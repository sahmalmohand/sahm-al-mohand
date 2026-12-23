/* Services section: lightweight anchor enhancement and accessibility */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('.service-action[href="#contact"]').forEach((link) => {
    link.addEventListener("click", () => {
      const target = document.querySelector("#contact");
      if (target) target.setAttribute("tabindex", "-1");
    });
  });
});
