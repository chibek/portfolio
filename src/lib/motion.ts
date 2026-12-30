import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { tildePath } from "./tilde";

const root = document.documentElement;

// Scroll distances at which the tilde sets off and comes home. The gap between
// them stops it from dithering.
const LEAVE = 40;
const RETURN = 12;

// Lenis leaves touch scrolling native and turns itself off for visitors who
// prefer reduced motion.
const lenis = new Lenis({ autoRaf: true });

// Lenis can follow links by itself, but the browser's own jump then shows for
// a frame and throws off where it lands. So the jump is prevented here.
document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey) return;
  const link = (event.target as Element).closest('a[href^="#"]');
  const id = link?.getAttribute("href")?.slice(1);
  const target = id && document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  history.pushState(null, "", `#${id}`);
  window.dispatchEvent(new HashChangeEvent("hashchange"));

  const margin = parseFloat(getComputedStyle(target).scrollMarginTop);
  const padding = parseFloat(getComputedStyle(root).scrollPaddingTop);
  const top = target.getBoundingClientRect().top + window.scrollY;
  lenis.scrollTo(target === root ? 0 : top - margin - padding, {
    duration: 1.2,
    easing: (t) => 1 - (1 - t) ** 4,
  });
  // The next Tab continues from there, as it does after a normal jump.
  if (target === root) return;
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
});

/**
 * Once the page scrolls, the tilde hops off the name and lands in the header;
 * back at the top it returns. Scrolling only starts the trip: a spring always
 * finishes it, so the tilde never rests halfway. It is the header's own mark
 * all along, moved to where the name's tilde sits.
 */
function followTilde(mark: SVGElement, slot: SVGElement) {
  const wave = mark.querySelector("path")!;
  let start = { x: 0, y: 0, scale: 1 };
  // 0 is on the name, 1 is in the header.
  let goal = window.scrollY > LEAVE ? 1 : 0;
  let position = goal;
  let speed = 0;
  let frame = 0;
  let before = 0;

  const place = () => {
    // Up first, then across, which bends the path into an arc.
    const across = 1 - Math.max(0, position) ** 1.7;
    const up = 1 - position;
    const x = start.x * across;
    const y = (start.y - window.scrollY) * up;
    const scale = 1 + (start.scale - 1) * up;
    mark.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    // Two full waves on the way, so it lands as a plain tilde.
    wave.setAttribute("d", tildePath(position * 4 * Math.PI));

    const home = position === 0;
    mark.style.visibility = home ? "hidden" : "visible";
    // The name keeps an ink tilde while the orange one is away.
    slot.style.setProperty("--accent", home ? "" : "var(--ink)");
  };

  const step = (now: number) => {
    // Small fixed steps keep the spring steady on a slow frame.
    let time = Math.min(0.05, (now - before) / 1000);
    before = now;
    for (; time > 0; time -= 0.004) {
      speed += ((goal - position) * 130 - speed * 19) * Math.min(time, 0.004);
      position += speed * Math.min(time, 0.004);
    }
    const arrived = Math.abs(goal - position) < 0.001 && Math.abs(speed) < 0.01;
    if (arrived) {
      position = goal;
      speed = 0;
      frame = 0;
    } else frame = requestAnimationFrame(step);
    place();
  };

  const onScroll = () => {
    if (window.scrollY > LEAVE) goal = 1;
    else if (window.scrollY < RETURN) goal = 0;
    if (goal === position || frame) return;
    before = performance.now();
    frame = requestAnimationFrame(step);
  };

  const measure = () => {
    mark.style.transform = "none";
    const from = slot.getBoundingClientRect();
    const to = mark.getBoundingClientRect();
    start = {
      x: from.left - to.left,
      y: from.top + window.scrollY - to.top,
      scale: from.width / to.width,
    };
    place();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  new ResizeObserver(measure).observe(document.body);
  document.fonts.ready.then(measure);
  measure();
}

const mark = document.querySelector<SVGElement>("[data-mark]");
const slot = document.querySelector<SVGElement>("[data-slot]");
if (mark && slot && root.classList.contains("motion")) followTilde(mark, slot);

/** The page takes the colour of the section crossing the middle of the screen. */
// The same colours as in index.css, for the browser bar on a phone.
const PAGE = "#e6eee8";
const GROUNDS: Record<string, string> = {
  valencia: "#f9dcc0",
  helsinki: "#cfe1ec",
  remote: "#dcdaf0",
  contact: "#17332d",
};
const themeColor = document.querySelector('meta[name="theme-color"]');
const showing = new Set<string>();
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) showing.add(target.id);
      else showing.delete(target.id);
    }
    const id = [...showing].pop() ?? "";
    root.dataset.ground = id;
    themeColor?.setAttribute("content", GROUNDS[id] ?? PAGE);
  },
  { rootMargin: "-50% 0px" },
);
for (const id of Object.keys(GROUNDS)) {
  const section = document.getElementById(id);
  if (section) observer.observe(section);
}
