(() => {
  const header = document.querySelector("[data-header]");
  const nav = document.querySelector("[data-nav]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open");
    }));
  }
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add("is-visible"));
  const y = document.querySelector("[data-year]"); if (y) y.textContent = new Date().getFullYear();

  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const select = form.querySelector("#f-type");
  document.querySelectorAll("[data-project-type]").forEach((a) => a.addEventListener("click", () => {
    if (select) select.value = a.dataset.projectType;
  }));
  const status = form.querySelector("[data-form-status]");
  const btn = form.querySelector("[data-submit]");
  const label = form.querySelector("[data-submit-label]");
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((f) => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.closest(".field").classList.toggle("is-invalid", bad);
      if (bad && ok) { f.focus(); ok = false; }
    });
    if (!ok) return;
    btn.disabled = true; label.textContent = "Sending…"; status.className = "form-status"; status.textContent = "";
    try {
      const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString() });
      if (!res.ok) throw new Error();
      form.classList.add("is-sent"); status.classList.add("is-success");
      status.textContent = "Thanks, your project details are on their way. We'll be in touch soon.";
    } catch {
      status.classList.add("is-error"); status.textContent = "Something went wrong. Please try again.";
      btn.disabled = false; label.textContent = "Send project details";
    }
  });
})();
