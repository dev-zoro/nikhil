document.documentElement.classList.add("js");
const root = document.documentElement;
const saved = localStorage.getItem("theme");
root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

document.addEventListener("DOMContentLoaded", () => {
	const themeBtn = document.getElementById("theme-btn");
	const setIcon = () => (themeBtn.textContent = root.dataset.theme === "dark" ? "☀" : "☾");
	setIcon();
	themeBtn.addEventListener("click", () => {
		root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
		localStorage.setItem("theme", root.dataset.theme);
		setIcon();
	});

	const menuBtn = document.getElementById("menu-btn"),
		links = document.getElementById("nav-links");
	menuBtn.addEventListener("click", () => {
		const open = links.classList.toggle("open");
		menuBtn.setAttribute("aria-expanded", open);
	});

	document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

	const io = new IntersectionObserver(
		(es) =>
			es.forEach((e) => {
				if (e.isIntersecting) {
					e.target.classList.add("show");
					io.unobserve(e.target);
				}
			}),
		{ threshold: 0.12 },
	);
	document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

	const form = document.getElementById("contact-form");
	if (form)
		form.addEventListener("submit", (ev) => {
			ev.preventDefault();
			const d = new FormData(form);
			const body = `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`;
			location.href = `mailto:patilnikhil.developer@gmail.com?subject=${encodeURIComponent("Message from your website")}&body=${encodeURIComponent(body)}`;
		});
});
