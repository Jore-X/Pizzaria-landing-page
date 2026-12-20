export function start_animations() {
  window.sr = ScrollReveal({ reset: true });

  sr.reveal("#cta .title", {
    origin: "left",
    duration: 2000,
    distance: "20%",
  });
  sr.reveal("#cta .description", {
    origin: "left",
    duration: 2000,
    distance: "20%",
    delay: 100,
  });
  sr.reveal("#cta_buttons", {
    origin: "left",
    duration: 2000,
    distance: "20%",
    delay: 150,
  });
  sr.reveal("#cta .social-media-buttons", {
    origin: "bottom",
    duration: 1000,
    distance: "40%",
  });
  sr.reveal(".pizza", {
    origin: "left",
    duration: 2000,
    distance: "20%",
  });
  sr.reveal("#advantages_deliver", {
    origin: "left",
    duration: 1000,
    distance: "20%",
  });
  sr.reveal(".diferential-cards", {
    origin: "right",
    duration: 2000,
    distance: "20%",
  });
}
