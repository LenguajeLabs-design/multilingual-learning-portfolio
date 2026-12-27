// Page motion. Everything here is optional: the page is complete and readable without it.
// Styles live in motion.css and apply only on screen and when reduced motion is off.

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealTargets = [
  ".section-heading > *", ".timeline > li", ".case-study-row", ".resource-feature", ".resource-item",
  ".approach-grid > li", ".workflow-copy", ".workflow-steps > li", ".session-list > li",
  ".capstone-layout > *", ".about-portrait", ".about-portrait + div", ".contact-layout > *",
].join(",");

/** Settle content into place the first time it scrolls into view. Returns a cleanup function. */
export function startReveals() {
  if (calm() || !("IntersectionObserver" in window)) return () => {};
  // Only content below the first screen is ever hidden, so nothing visible blinks out.
  const waiting = Array.from(document.querySelectorAll<HTMLElement>(revealTargets))
    .filter((element) => element.getBoundingClientRect().top > window.innerHeight);
  const observer = new IntersectionObserver((entries) => {
    // Skip anything a jump has already shown (see settleVisible).
    entries.filter((entry) => entry.isIntersecting && entry.target.hasAttribute("data-reveal")).forEach(({ target }, index) => {
      (target as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(index, 5) * 70}ms`);
      target.setAttribute("data-reveal", "shown");
      observer.unobserve(target);
    });
    // The tall top margin counts anything already scrolled past as seen.
  }, { root: document, rootMargin: "100000px 0px -6% 0px" });
  waiting.forEach((element) => { element.setAttribute("data-reveal", "waiting"); observer.observe(element); });
  return () => { observer.disconnect(); waiting.forEach((element) => element.removeAttribute("data-reveal")); };
}

/** Show whatever a jump lands on (or passes) at once, so the page change is the only motion. */
function settleVisible() {
  document.querySelectorAll<HTMLElement>('[data-reveal="waiting"]').forEach((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight) element.removeAttribute("data-reveal");
  });
}

/** Go to an in-page section: update the address, scroll, and move focus there. */
export function goToSection(hash: string) {
  const target = document.getElementById(hash.slice(1));
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);
  if (!target) return;
  const previousTabIndex = target.getAttribute("tabindex");
  target.tabIndex = -1;
  target.scrollIntoView();
  target.focus({ preventScroll: true });
  target.addEventListener("blur", () => {
    if (previousTabIndex === null) target.removeAttribute("tabindex");
    else target.setAttribute("tabindex", previousTabIndex);
  }, { once: true });
  settleVisible();
}

/** Turn from one part of the page to another with a short cross-fade; a plain jump where unsupported. */
export function turnPage(hash: string, update: () => void) {
  const target = document.getElementById(hash.slice(1));
  if (!target || calm() || !document.startViewTransition) { update(); return; }
  const goingUp = hash === "#top" || target.getBoundingClientRect().top < 0;
  document.documentElement.style.setProperty("--turn", goingUp ? "-1" : "1");
  document.startViewTransition(update).ready.catch(() => {});
}
