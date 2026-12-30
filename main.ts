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

const hint = document.querySelector(".hint")!;
art.addEventListener("click", () => {
  const asleep = art.getAttribute("aria-pressed") === "true";
  hint.textContent = asleep ? "Zzz… tap to wake" : "Tap for a catnap";
});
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
