// Page motion. Everything here is optional: the page is complete and readable without it.
// Styles live in motion.css and apply only on screen and when reduced motion is off.

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// How each kind of content arrives is set per element in motion.css.
const revealTargets = [
  ".section-heading h2", ".section-heading p:not(.eyebrow)", ".section-heading .resume-link", ".approach-band h2", ".contact-band h2", ".about-section h2",
  ".values-section h2", ".values-list > li", ".timeline > li", ".experience-logo", ".case-study-row", ".project-logo",
  ".resource-feature-copy", ".resource-copy", ".resource-feature-cover", ".resource-image",
  ".approach-grid > li", ".workflow-copy", ".workflow-visual", ".workflow-steps > li", ".session-list > li",
  ".capstone-layout > *", ".about-portrait img", ".about-section .section-description", ".about-current", ".about-languages", ".career-comic", ".contact-actions",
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
      (target as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(index, 5) * 110}ms`);
      target.setAttribute("data-reveal", "shown");
      observer.unobserve(target);
    });
    // The tall top margin counts anything already scrolled past as seen.
  }, { root: document, rootMargin: "100000px 0px -12% 0px" });
  waiting.forEach((element) => { element.setAttribute("data-reveal", "waiting"); observer.observe(element); });
  return () => { observer.disconnect(); waiting.forEach((element) => element.removeAttribute("data-reveal")); };
}

/** Count the figures up to their real value once, when they come into view. Returns a cleanup function. */
export function startCounts() {
  if (calm() || !("IntersectionObserver" in window)) return () => {};
  const restore: (() => void)[] = [];
  const observer = new IntersectionObserver((entries) => entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
    observer.unobserve(target);
    const text = target.firstChild;
    const final = text?.nodeValue ?? "";
    const total = Number(final.match(/[\d,]+/)?.[0].replace(/,/g, ""));
    if (!text || !total) return;
    let frame = 0;
    const begin = performance.now();
    const step = (now: number) => {
      const progress = Math.min(Math.max((now - begin) / 1300, 0), 1);
      const value = Math.round(total * (1 - (1 - progress) ** 3));
      text.nodeValue = progress === 1 ? final : final.replace(/[\d,]+/, value.toLocaleString("en-US"));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    restore.push(() => { cancelAnimationFrame(frame); text.nodeValue = final; });
  }), { threshold: .6 });
  document.querySelectorAll(".proof-strip strong").forEach((element) => observer.observe(element));
  return () => { observer.disconnect(); restore.forEach((undo) => undo()); };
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
