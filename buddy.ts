const chat = document.querySelector<HTMLDialogElement>("#chat")!;
const log = document.querySelector("#log")!;
const input = chat.querySelector("input")!;
const awards = document.querySelector<HTMLDialogElement>("#awards")!;
const badges = document.querySelector<HTMLButtonElement>("#badges")!;
const titles = ["First purr", "Bless you!", "Peace offering", "Desk detective"];
const found = new Set<string>();
try {
  for (const value of JSON.parse(localStorage.getItem("buddy-tricks") || "[]"))
    found.add(value);
} catch {}
function render() {
  const unlocked = [
    found.has("pet"),
    found.has("sneeze"),
    found.has("peace"),
    ["sleep", "music", "type", "drink", "angry", "pet", "sneeze"].every((x) =>
      found.has(x),
    ),
  ];
  badges.textContent = "★ " + unlocked.filter(Boolean).length + "/4";
  document.querySelector("#list")!.replaceChildren(
    ...titles.map((title, i) => {
      const row = document.createElement("p");
      row.textContent = unlocked[i]
        ? "★ " + title
        : "☆ " +
          [
            "Find a favorite spot",
            "Try a little boop",
            "Make up after a tail tease",
            "Discover all seven reactions",
          ][i];
      return row;
    }),
  );
}
render();
let lastTail = 0,
  level = 0;
const moods: Record<string, string> = {
  sleep: "Sleepy",
  music: "Grooving",
  type: "Focused",
  drink: "Cozy",
  pet: "Happy",
  sneeze: "Surprised",
};
export function updateMood(art: HTMLElement, action: string) {
  const now = Date.now();
  if (action === "angry") {
    level = now - lastTail < 5000 ? Math.min(3, level + 1) : 1;
    lastTail = now;
  }
  if (action === "pet") {
    if (now - lastTail < 5000) found.add("peace");
    lastTail = level = 0;
  }
  art.dataset.heat = String(level);
  document.querySelector("#mood")!.textContent =
    action === "angry"
      ? ["", "Irritated", "Grumpy", "Furious"][level]
      : moods[action] || "Calm";
  if (!action) return;
  found.add(action);
  try {
    localStorage.setItem("buddy-tricks", JSON.stringify([...found]));
  } catch {}
  render();
}
badges.onclick = () => {
  if (awards.open) {
    awards.close();
    return;
  }
  awards.show();
  badges.setAttribute("aria-expanded", "true");
};
document.addEventListener("click", (event) => {
  if (
    awards.open &&
    event.target instanceof Node &&
    !badges.contains(event.target) &&
    !awards.contains(event.target)
  )
    awards.close();
});
awards.onclose = () => {
  badges.setAttribute("aria-expanded", String(awards.open));
};
const askButton = document.querySelector<HTMLButtonElement>("#ask")!;
const mini = document.querySelector<HTMLButtonElement>("#mini-buddy")!;
const artwork = document.querySelector<HTMLElement>(".art")!;
function syncLauncher() {
  mini.hidden = artwork.getBoundingClientRect().bottom > 0;
  askButton.setAttribute("aria-expanded", String(chat.open));
  mini.setAttribute("aria-expanded", String(chat.open));
  mini.title = chat.open ? "Minimize chat" : "Chat with Chocnut";
  mini.setAttribute("aria-label", mini.title);
}
new IntersectionObserver(syncLauncher).observe(artwork);
window.addEventListener("resize", syncLauncher);
syncLauncher();
function toggleChat() {
  if (chat.open) {
    chat.close();
    return;
  }
  awards.close();
  chat.show();
  syncLauncher();
  log.scrollTop = log.scrollHeight;
  if (matchMedia("(pointer:fine)").matches)
    input.focus({ preventScroll: true });
}
askButton.onclick = mini.onclick = toggleChat;
chat.onclose = () => {
  syncLauncher();
  if (
    document.activeElement === document.body ||
    chat.contains(document.activeElement)
  ) {
    (mini.hidden ? askButton : mini).focus({ preventScroll: true });
  }
};
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (awards.open) {
    event.preventDefault();
    awards.close();
  } else if (chat.open) {
    event.preventDefault();
    chat.close();
  }
});
for (const dialog of [chat, awards])
  dialog.querySelector("button")!.onclick = () => dialog.close();
type Reply = [RegExp, string, string?, string?];
const replies: Reply[] = [
  [/your name|who are you|pangalan mo/, "I’m Chocnut, Jenwille’s desk cat!"],
  [
    /résumé|resume|\bcv\b/,
    "Here’s his résumé.",
    "Download résumé",
    "[download]",
  ],
  [
    /cost|price|budget|rate\b|rates|how much|quote/,
    "For a quote, email Jenwille with your scope, timing and budget.",
    "Email Jenwille",
    "footer a",
  ],
  [
    /hire|available|availability|contact|e-?mail|reach|book|work with|hiring/,
    "Jenwille is available for freelance work. Email robiasjenwille@gmail.com with your project and deadline. He usually replies within 24 hours.",
    "Write an email",
    "footer a",
  ],
  [
    /balik\s*gamit|lost and found/,
    "His team built a campus lost and found for RTU. Students and staff can report and claim items.",
    "Visit BalikGamit",
    "article:nth-child(2) .cover",
  ],
  [
    /side\s*quest|gaming|games/,
    "Jenwille designed Sidequest to track games, hours and reviews. The database is currently paused.",
    "Visit Sidequest",
    ".cover",
  ],
  [
    /github|source code/,
    "Explore Jenwille’s repositories.",
    "Open GitHub",
    "#work .row a",
  ],
  [
    /sheet|spreadsheet|data entry|tracker/,
    "Try his price tracker, order log and admin task list.",
    "Open Google Sheets",
    ".sample a",
  ],
  [
    /projects?|portfolio|examples?|samples?|show.*work/,
    "Explore Sidequest, BalikGamit and his spreadsheet samples. Ask me about any one of them.",
    "See selected work",
    "#work",
  ],
  [
    /assistant|\bva\b|admin|calendar|inbox/,
    "He handles scheduling, inboxes, research, data entry and customer follow-ups.",
    "See services",
    "#services",
  ],
  [
    /web|wordpress|wix|landing page/,
    "He builds responsive sites with custom code, WordPress or Wix and handles maintenance after launch.",
    "See services",
    "#services",
  ],
  [
    /skills?|tools?|stack|languages?/,
    "His toolkit includes TypeScript, Python, WordPress, Wix and Google Sheets.",
  ],
  [
    /services?|what.*do|help/,
    "Jenwille builds websites and provides virtual assistance for small businesses.",
    "See services",
    "#services",
  ],
  [
    /cat|buddy|chocnut|tricks?|badges?|pet/,
    "Pet my forehead, tap my nose or try my headphones. There are seven reactions and four hidden badges.",
  ],
  [
    /about|who is|student|school|where|based|background/,
    "Jenwille Robias is an IT student at Rizal Technological University in Pasig City, Philippines. He works as a web developer and virtual assistant.",
    "More about him",
    "#about",
  ],
  [
    /^(hi|hey|hello)\b/,
    "Meow! Ask about projects, services, skills or hiring Jenwille.",
  ],
];
const history: string[] = [];
const controls = chat.querySelectorAll<HTMLButtonElement>(
  "#suggest button, form button",
);
async function ask(question: string, local = false) {
  if (chat.hasAttribute("aria-busy")) return;
  if (!question.trim()) return;
  const bubble = document.createElement("p");
  bubble.className = "mine";
  bubble.textContent = question;
  const response = document.createElement("p");
  const match = replies.find(([pattern]) =>
    pattern.test(question.toLowerCase()),
  );
  log.append(bubble, response);
  input.value = "";
  let answer = "";
  if (!local && /^https?:$/.test(location.protocol)) {
    chat.setAttribute("aria-busy", "true");
    controls.forEach((b) => (b.disabled = true));
    response.textContent = "Chocnut is thinking…";
    log.scrollTop = log.scrollHeight;
    try {
      const result = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ turns: [...history, question] }),
        signal: AbortSignal.timeout(10000),
      });
      if (result.ok) {
        const data = await result.json();
        if (typeof data.reply === "string") answer = data.reply.trim();
      }
    } catch {
      /* The local FAQ remains available offline. */
    } finally {
      chat.removeAttribute("aria-busy");
      controls.forEach((b) => (b.disabled = false));
    }
  }
  response.textContent =
    answer ||
    match?.[1] ||
    "I don’t have that answer. Try asking about a project, or contact Jenwille directly.";
  if (!local) {
    history.push(question, response.textContent!);
    history.splice(0, Math.max(0, history.length - 4));
    const label = document.createElement("small");
    label.textContent = answer ? "Groq AI" : "Local FAQ";
    response.prepend(label);
  }
  const target = match ? match[3] : "#contact";
  if (target) {
    const link = document.createElement("a");
    link.textContent = (match?.[2] || "Contact Jenwille") + " ↗";
    if (target.startsWith("#") && !target.includes(" ")) {
      link.href = target;
    } else {
      link.href = document.querySelector<HTMLAnchorElement>(target)!.href;
      if (target === "[download]") link.download = "Jenwille-Robias.pdf";
      else if (link.protocol === "https:") {
        link.target = "_blank";
        link.rel = "noopener";
      }
    }
    response.append(link);
  }

  log.scrollTop = log.scrollHeight;
}
chat.querySelector("form")!.onsubmit = (e) => {
  e.preventDefault();
  ask(input.value);
};
chat
  .querySelectorAll<HTMLButtonElement>("#suggest button")
  .forEach((b) => (b.onclick = () => ask(b.textContent!, true)));
