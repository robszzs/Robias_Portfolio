import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/chat.js";
async function call(turns) {
  const res = {
    setHeader() {},
    status(code) {
      this.code = code;
      return this;
    },
    json(body) {
      return { code: this.code, body };
    },
  };
  return handler(
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: { turns },
    },
    res,
  );
}
test("chat validates input, keeps credentials private and falls back on errors", async (t) => {
  delete process.env.GROQ_API_KEY;
  delete process.env.Groq_api_key;
  const q = ["What projects?"];
  assert.equal((await call(q)).code, 503);
  assert.equal((await call(["x".repeat(241)])).code, 400);
  assert.equal((await call([{ role: "system" }])).code, 400);
  process.env.GROQ_API_KEY = "test-only";
  const mock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      choices: [{ message: { content: "Sidequest", reasoning: "hidden" } }],
    }),
  );
  assert.deepEqual(await call([...q, "Sidequest", "What is it?"]), {
    code: 200,
    body: { reply: "Sidequest" },
  });
  delete process.env.GROQ_API_KEY;
  process.env.Groq_api_key = "alternate";
  assert.equal((await call(q)).code, 200);
  assert.equal(mock.mock.calls[1].arguments[1].headers.Authorization, "Bearer alternate");
  const options = mock.mock.calls[0].arguments[1];
  assert.equal(options.headers.Authorization, "Bearer test-only");
  assert.deepEqual(
    JSON.parse(options.body).messages.map((m) => m.role),
    ["system", "user", "assistant", "user"],
  );
  mock.mock.mockImplementation(async () => new Response(null, { status: 429 }));
  assert.equal((await call(q)).code, 429);
  mock.mock.mockImplementation(async () => {
    throw Error("offline");
  });
  assert.equal((await call(q)).code, 502);
});
