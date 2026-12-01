// Address the quote form is sent to. Change this to your real address.
const QUOTE_EMAIL = "info@peittava.fi";

// Lets iOS Safari show :active press feedback the moment a finger touches a button
document.addEventListener("touchstart", () => {}, { passive: true });

// Mobile navigation
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Sulje valikko" : "Avaa valikko");
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
});
document.addEventListener("pointerdown", (e) => {
  if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
});

// Soft shadow under the header once the page scrolls
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal content on scroll, with a short stagger for items in the same row
const revealEls = document.querySelectorAll(".section-head, .menu-group, .price-note, .person, .promises li, .steps li, .faq details, .form");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries
      .filter((e) => e.isIntersecting)
      .forEach((e, i) => {
        e.target.style.transitionDelay = `${Math.min(i, 3) * 60}ms`;
        e.target.classList.add("visible");
        io.unobserve(e.target);
      });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

// Mobile bar: hide while the contact form is on screen (it already has the CTA)
const bar = document.querySelector(".mobile-bar");
const contact = document.getElementById("tarjous");
if (bar && contact && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => { bar.style.visibility = e.isIntersecting ? "hidden" : ""; }, { threshold: 0.15 }).observe(contact);
}

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Quote form: validates inline, then opens the visitor's email app with a prefilled message.
// To receive submissions without email apps, point the form to a service such as
// Formspree or your hosting provider's form handler instead.
const form = document.getElementById("quote-form");
const note = document.getElementById("form-note");
if (form) {
  const fields = form.querySelectorAll("input, select, textarea");
  const isBad = (el) => !el.checkValidity() || (el.required && !el.value.trim());
  const mark = (el) => {
    const bad = isBad(el);
    el.classList.toggle("invalid", bad);
    el.setAttribute("aria-invalid", bad);
    return bad;
  };

  // Check each field as the visitor leaves it, not only on submit
  form.addEventListener("focusout", (e) => {
    if (e.target.matches("input, select, textarea") && (e.target.value.trim() || e.target.classList.contains("touched"))) {
      e.target.classList.add("touched");
      mark(e.target);
    }
  });
  form.addEventListener("input", (e) => {
    e.target.classList.add("touched");
    if (e.target.classList.contains("invalid") && !isBad(e.target)) mark(e.target);
    if (note.classList.contains("err") && ![...fields].some((f) => f.classList.contains("invalid"))) {
      note.className = "form-note"; note.textContent = "";
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstInvalid = null;
    fields.forEach((el) => { if (mark(el) && !firstInvalid) firstInvalid = el; });
    if (firstInvalid) {
      note.className = "form-note err";
      note.textContent = "Täytä tähdellä merkityt kentät.";
      firstInvalid.focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const body =
      `Nimi: ${d.nimi}\nPuhelin: ${d.puhelin}\nSähköposti: ${d.sahkoposti || "-"}\n` +
      `Osoite: ${d.osoite}\nKohde: ${d.kohde}\nAjankohta: ${d.ajankohta}\n\n${d.viesti || ""}`;
    window.location.href =
      `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent("Tarjouspyyntö: " + d.kohde)}&body=${encodeURIComponent(body)}`;
    note.className = "form-note ok";
    note.textContent = "Kiitos! Sähköpostiohjelmasi avautuu. Lähetä viesti sieltä, niin palaamme asiaan pian.";
  });
}
