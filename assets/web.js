// La firma: el hilo se cose al bajar. Sin JS o con movimiento reducido queda entero.
(() => {
  const q = document.getElementById("q");
  if (q) {
    q.parentElement.hidden = false;
    q.addEventListener("input", () => {
      const v = q.value.trim().toLowerCase();
      let n = 0;
      document.querySelectorAll(".archive details").forEach((d, i) => {
        let en = 0;
        d.querySelectorAll("li").forEach((li) => { li.hidden = !li.dataset.s.includes(v); if (!li.hidden) en++; });
        d.hidden = !en; d.open = v ? true : i === 0; n += en;
      });
      document.getElementById("nada").hidden = n > 0;
    });
  }
  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const hilo = document.querySelector(".thread > i");
  if (!hilo) return;
  gsap.fromTo(hilo, { scaleY: 0.08 }, { scaleY: 1, ease: "none",
    scrollTrigger: { trigger: ".thread", start: "top 80%", end: "bottom bottom", scrub: 0.4 } });
  document.querySelectorAll(".filters input, .archive details").forEach((el) =>
    el.addEventListener(el.tagName === "INPUT" ? "change" : "toggle", () => ScrollTrigger.refresh()));
})();
