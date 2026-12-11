
document.addEventListener("DOMContentLoaded", () => {
  // Automatically update the copyright year.
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Remove an unwanted oversized green floating star on mobile.
  function removeFloatingStar() {
    const elements = document.body.querySelectorAll("*");

    elements.forEach((element) => {
      if (
        element.closest(
          ".site-header, .site-footer, .home-ornament-button"
        )
      ) {
        return;
      }

      const style = window.getComputedStyle(element);
      const rect = element.getBoundingClientRect();

      const isFixed = style.position === "fixed";
      const isLarge = rect.width >= 80 && rect.height >= 80;

      const background = style.backgroundColor.match(
        /rgba?\((\d+),\s*(\d+),\s*(\d+)/
      );

      const isGreen = background &&
        Number(background[2]) > Number(background[1]) * 1.2 &&
        Number(background[2]) > Number(background[3]) * 1.2;

      const hasStar =
        /✳|✱|✴|✦|✻|✼|★|☆/.test(element.textContent) ||
        element.querySelector("svg");

      if (isFixed && isLarge && isGreen && hasStar) {
        element.remove();
      }
    });
  }

  removeFloatingStar();

  // Check again if another script adds the floating element.
  const observer = new MutationObserver(() => {
    removeFloatingStar();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Stop observing after the page has finished loading.
  window.addEventListener("load", () => {
    setTimeout(() => observer.disconnect(), 5000);
  });
});
