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
