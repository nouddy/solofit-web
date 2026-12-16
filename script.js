document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("[data-billing]").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll("[data-billing]").forEach(b => {
      b.classList.toggle("selected", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    const yearly = button.dataset.billing === "yearly";
    document.querySelectorAll(".price[data-monthly]").forEach(price => {
      price.innerHTML = `${yearly ? price.dataset.yearly : price.dataset.monthly} <small>/ mes${yearly ? ", pri letnem obračunu" : ""}</small>`;
    });
  }));
  const form = document.querySelector("#contact-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = form.querySelector(".form-status");
    status.textContent = "Hvala! Vaše sporočilo je pripravljeno. To je predstavitveni obrazec in podatki niso bili poslani.";
    form.reset();
  });
});