// Меню: Esc закрывает и возвращает фокус
const menu = document.querySelector(".menu");
if (menu) {
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
  document.addEventListener("click", (e) => { if (menu.open && (!menu.contains(e.target) || e.target.closest("nav a"))) menu.open = false; });
}

// Нить переплёта: дошивается до середины экрана по мере чтения
const thread = document.querySelector(".thread i");
if (thread && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let q = false; const sew = () => { q = false; thread.style.setProperty("--sewn", `${Math.round(scrollY + innerHeight * 0.72)}px`); };
  addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(sew); } }, { passive: true }); addEventListener("resize", sew); sew();
} else if (thread) thread.style.setProperty("--sewn", "100%");
