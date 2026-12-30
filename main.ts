import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import {
  createIcons,
  Command,
  LayoutDashboard,
  Folder,
  Layers,
  User,
  Mail,
  PawPrint,
  MapPin,
  Globe,
  ArrowDown,
  ArrowUpRight,
  Download,
  CodeXml,
  CalendarCheck,
} from "lucide";
createIcons({
  icons: {
    Command,
    LayoutDashboard,
    Folder,
    Layers,
    User,
    Mail,
    PawPrint,
    MapPin,
    Globe,
    ArrowDown,
    ArrowUpRight,
    Download,
    CodeXml,
    CalendarCheck,
  },
});
const art = document.querySelector<HTMLDivElement>(".art")!;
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

const hint = document.querySelector(".hint")!;
const dock = [...document.querySelectorAll<HTMLAnchorElement>("nav a")];
const sections = dock.map((a) => document.querySelector<HTMLElement>(a.hash)!);
function followScroll() {
  let active = 0;
  sections.forEach((s, i) => {
    if (s.getBoundingClientRect().top <= innerHeight * 0.38) active = i;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
    active = location.hash === "#about" ? dock.length - 2 : dock.length - 1;
  dock.forEach((a, i) => {
    if (i === active) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
  if (!reduced.matches)
    art.style.transform =
      "translateY(" +
      Math.min(scrollY * 0.055, 12) +
      "px) rotate(" +
      Math.min(scrollY * 0.012, 3) +
      "deg)";
}
window.addEventListener("scroll", followScroll, { passive: true });
window.addEventListener("resize", followScroll);
window.addEventListener("hashchange", followScroll);
followScroll();
const track = document.querySelector("audio")!;
track.volume = 0.35;
const prompts: Record<string, string> = {
  sleep: "Zzz… tap the eyes to wake",
  music: "Now playing • tap headphones to pause",
  type: "Click, click… shipped!",
  drink: "A little coffee break",
  angry: "Hey! Paws off my tail!",
};
const mute = document.querySelector<HTMLButtonElement>("#mute")!;
const effects = [
  ...document.querySelectorAll<HTMLAudioElement>("audio[data-effect]"),
];
mute.onclick = () => {
  const muted = !track.muted;
  for (const sound of [track, ...effects]) sound.muted = muted;
  mute.setAttribute("aria-pressed", String(muted));
  mute.textContent = muted ? "Sound off" : "Sound on";
};
const snore = document.querySelector<HTMLAudioElement>(
  'audio[data-effect="sleep"]',
)!;
function wake() {
  if (art.dataset.state === "sleep") react("");
}
snore.addEventListener("ended", wake);
function playEffect(action: string) {
  for (const effect of effects) {
    effect.pause();
    if (
      effect.dataset.effect === action &&
      (!track.muted || effect === snore)
    ) {
      effect.currentTime = 0;
      effect.volume = 0.55;
      effect.play().catch((error) => {
        if (
          effect === snore &&
          error.name !== "AbortError" &&
          art.dataset.state === "sleep"
        ) {
          timer = window.setTimeout(
            wake,
            Number.isFinite(snore.duration) ? snore.duration * 1000 : 3000,
          );
        }
      });
    }
  }
}
const idle = hint.textContent;
let timer = 0;
function react(action: string) {
  clearTimeout(timer);
  playEffect(action);
  if (action !== "music") track.pause();
  art.dataset.state = action;
  hint.textContent = prompts[action] ?? idle;
  art
    .querySelectorAll("button[aria-pressed]")
    .forEach((b) =>
      b.setAttribute(
        "aria-pressed",
        String(b.getAttribute("data-act") === action),
      ),
    );
  if (action === "music") {
    track.play().catch(() => {
      if (art.dataset.state === "music") {
        react("");
        hint.textContent = "Audio unavailable. Tap headphones to retry.";
      }
    });
  } else if (action && action !== "sleep") {
    timer = window.setTimeout(
      () => react(""),
      action === "drink" ? 2200 : 1450,
    );
  }
}
art.querySelectorAll("button").forEach((button) => {
  button.title = button.getAttribute("aria-label")!;
  button.onclick = () => {
    const action = button.dataset.act!;
    if (action === art.dataset.state) {
      if (button.hasAttribute("aria-pressed")) react("");
      else {
        react(action);
        art
          .getAnimations({ subtree: true })
          .forEach((a) => (a.currentTime = 0));
      }
    } else react(action);
  };
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    wake();
    playEffect("");
  }
  if (document.hidden && art.dataset.state === "music") react("");
});
