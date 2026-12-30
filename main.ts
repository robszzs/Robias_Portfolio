import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import {
  createIcons,
  ArrowDown,
  ArrowUpRight,
  Download,
  CodeXml,
  CalendarCheck,
} from "lucide";
createIcons({
  icons: { ArrowDown, ArrowUpRight, Download, CodeXml, CalendarCheck },
});
const art = document.querySelector<HTMLButtonElement>(".art")!;
const gaze = document.querySelector<SVGGElement>("#gaze")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
window.addEventListener("pointermove", ({ clientX, clientY }) => {
  if (reduced.matches) return;
  const box = art.getBoundingClientRect();
  const angle = Math.atan2(
    clientY - box.top - box.height * 0.4,
    clientX - box.left - box.width / 2,
  );
  gaze.setAttribute(
    "transform",
    `translate(${7 * Math.cos(angle) - 4} ${8 * Math.sin(angle) - 5})`,
  );
});
art.onclick = () =>
  art.setAttribute(
    "aria-pressed",
    String(art.getAttribute("aria-pressed") !== "true"),
  );
const copy = document.querySelector<HTMLButtonElement>("#copy")!;
copy.setAttribute("aria-live", "polite");
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(
      document.querySelector<HTMLAnchorElement>("footer a")!.textContent!,
    );
    copy.textContent = "Copied!";
  } catch {
    copy.textContent = "Select the address to copy";
  }
  setTimeout(() => (copy.textContent = "Copy email"), 3000);
};

const clock = document.querySelector("time")!;
const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  hour: "2-digit",
  minute: "2-digit",
});
function updateClock() {
  clock.textContent = localTime.format(new Date());
}
updateClock();
setInterval(updateClock, 10000);

const skyline = document.querySelector(".skyline")!;
for (let i = 0; i < 34; i++) {
  const tower = document.createElement("i");
  tower.style.height = 20 + Math.round(65 * Math.abs(Math.sin(i * 47.6))) + "%";
  tower.style.width = 4 + (i % 4) + "%";
  tower.style.left = (i % 17) * 6 + "%";
  skyline.append(tower);
}
const roles = document.querySelectorAll<HTMLButtonElement>(".roles button");
const intro = document.querySelector("#intro")!;
const original = intro.textContent;
const action = document.querySelector<HTMLAnchorElement>(".blue")!;
roles.forEach(
  (button, index) =>
    (button.onclick = () => {
      roles.forEach((b) =>
        b.setAttribute("aria-pressed", String(b === button)),
      );
      document.body.classList.toggle("assistant", !!index);
      intro.textContent = index
        ? "I manage inboxes, calendars and customer follow-ups so small business owners can focus on their clients."
        : original;
      action.href = index ? "#tracking" : "#work";
      action.firstChild!.textContent = index
        ? "View sample "
        : "View projects ";
    }),
);
art.addEventListener("click", () => {
  document.querySelector(".hint")!.textContent =
    art.getAttribute("aria-pressed") === "true"
      ? "☾ Tap to wake up"
      : "✦ Tap cat to nap";
});
