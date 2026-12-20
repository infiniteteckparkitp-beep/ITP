"use strict";

const CONTACT_EMAIL = "hemalathad126@gmail.com";

// Keep the footer year current.
document.querySelector("#year").textContent = new Date().getFullYear();

// Make each project CTA prefill the contact message with its project name.
document.querySelectorAll(".project-contact").forEach((link) => {
  link.addEventListener("click", () => {
    const projectName = link.dataset.project;
    const messageField = document.querySelector("#message");
    if (messageField && projectName) {
      messageField.value = `Hello Hemalatha, I would like to know more about ${projectName}.`;
    }
  });
});

// Static-site contact form: opens the visitor's email application with a prepared message.
// Connect a form service or backend later if you want submissions stored automatically.
document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim();
  const message = String(formData.get("message")).trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

  document.querySelector("#form-note").textContent = "Opening your email application…";
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
