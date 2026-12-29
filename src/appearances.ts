// Shows the "Upcoming" label on /appearances/ only until the event has passed.
document.querySelectorAll<HTMLElement>("[data-upcoming-until]").forEach((label) => {
  label.hidden = Date.now() >= Date.parse(label.dataset.upcomingUntil!);
});
