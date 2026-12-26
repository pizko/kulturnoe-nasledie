// Подчёркивает год, который сейчас читают
const nav = [...document.querySelectorAll(".years-nav a")];
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) nav.forEach((a) => a.classList.toggle("is-now", a.hash === "#" + e.target.id)); }), { rootMargin: "-20% 0px -70% 0px" });
document.querySelectorAll(".year").forEach((y) => io.observe(y));
