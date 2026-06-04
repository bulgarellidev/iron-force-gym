
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".toggle-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      card.classList.toggle("active");

      btn.textContent = card.classList.contains("active")
        ? "Ver menos"
        : "Ver detalles";
    });
  });
});