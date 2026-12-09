"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const toast = document.querySelector("#site-toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 4800);
}

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -58% 0px", threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

document.querySelector(".profile-photo").addEventListener("error", (event) => {
  event.currentTarget.hidden = true;
});

document.querySelector("#resume-download").addEventListener("click", () => {
  const message = "The CV PDF was not included. Add the actual resume as assets/Manoj_Kumar_Kommana_CV.pdf to enable this download.";
  document.querySelector("#resume-status").textContent = message;
  showToast(message);
});

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const fields = [...contactForm.querySelectorAll("input, textarea")];

function validateField(field) {
  const isValid = field.checkValidity();
  field.setAttribute("aria-invalid", String(!isValid));
  return isValid;
}

fields.forEach((field) => {
  field.addEventListener("input", () => {
    if (field.hasAttribute("aria-invalid")) validateField(field);
    formFeedback.textContent = "";
    formFeedback.classList.remove("success");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalidFields = fields.filter((field) => !validateField(field));
  if (invalidFields.length) {
    formFeedback.classList.remove("success");
    formFeedback.textContent = "Please check the highlighted fields and complete the form.";
    invalidFields[0].focus();
    return;
  }

  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim();
  const subject = String(formData.get("subject")).trim();
  const message = String(formData.get("message")).trim();
  const body = `Hello Manoj,\n\n${message}\n\nBest regards,\n${name}\n${email}`;
  const mailto = `mailto:manojkumarkommana05@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formFeedback.classList.add("success");
  formFeedback.textContent = "Opening your email application. Your message has not been sent or stored by this website.";
  window.location.href = mailto;
});

document.querySelector("#copyright-year").textContent = String(new Date().getFullYear());
