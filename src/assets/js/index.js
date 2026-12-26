// Указатель: фото меняется вслед за названием. Карта: нить прошивает города один раз.
const box = document.querySelector("[data-index]");
const pick = (id) => box.querySelectorAll("[data-pic]").forEach((p) => p.classList.toggle("is-on", p.dataset.pic === id));
box.querySelectorAll("[data-project]").forEach((a) => { for (const e of ["pointerenter", "focus"]) a.addEventListener(e, () => pick(a.dataset.project)); });
const map = document.querySelector("[data-map]");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  map.classList.add("js-map");
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { map.classList.add("is-sewn"); o.disconnect(); } }, { threshold: 0.35 }).observe(map);
}
