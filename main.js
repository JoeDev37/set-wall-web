
document.addEventListener("DOMContentLoaded", () => {
  // ================================
  // THEME SWITCHER
  // ================================

  const themeToggle = document.querySelector("#theme-toggle");
  const themeIcon = document.querySelector("#theme-icon");
  const root = document.documentElement;

  function setTheme(theme) {
    root.dataset.theme = theme;

    const isDark = theme === "dark";

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );

    try {
      localStorage.setItem("set-wall-theme", theme);
    } catch (error) {
      console.warn("Could not save theme preference:", error);
    }
  }

  let savedTheme = "dark";

  try {
    const storedTheme = localStorage.getItem("set-wall-theme");

    if (storedTheme === "dark" || storedTheme === "light") {
      savedTheme = storedTheme;
    }
  } catch (error) {
    console.warn("Could not read saved theme:", error);
  }

  setTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme = root.dataset.theme;
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    setTheme(newTheme);
  });

  // ================================
  // NAVIGATION ACTIVE LINK
  // ================================

  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });

  // ================================
  // COPY COMMANDS
  // ================================

  const copyButtons = document.querySelectorAll(".copy-button");

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const command = button.dataset.copy;

      try {
        await navigator.clipboard.writeText(command);

        button.textContent = "Copied!";

        setTimeout(() => {
          button.textContent = "Copy";
        }, 1500);

      } catch (error) {
        button.textContent = "Copy failed";
        console.error("Could not copy command:", error);
      }
    });
  });

});
