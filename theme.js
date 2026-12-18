(() => {
  const key = "vincentbass-theme";
  const root = document.documentElement;
  const button = document.querySelector("[data-theme-toggle]");
  const apply = (theme) => {
    root.dataset.theme = theme;
    const next = theme === "dark" ? "light" : "dark";
    if (button) {
      button.textContent = next === "light" ? "☼ Light mode" : "☾ Dark mode";
      button.setAttribute("aria-label", `Switch to ${next} mode`);
      button.setAttribute("aria-pressed", String(theme === "light"));
    }
  };
  let theme = "dark";
  try {
    if (localStorage.getItem(key) === "light") theme = "light";
  } catch (_) {}
  apply(theme);
  if (button) {
    button.addEventListener("click", () => {
      theme = root.dataset.theme === "dark" ? "light" : "dark";
      apply(theme);
      try { localStorage.setItem(key, theme); } catch (_) {}
    });
  }
})();
