const themeToggle = document.getElementById("theme-toggle");

function setTheme(theme) {
    const isDark = theme === "dark";

    document.documentElement.setAttribute("data-kern-theme", theme);
    let themeToggleIcon = themeToggle.querySelector("span");
    themeToggleIcon.setAttribute("aria-pressed", String(isDark));
    themeToggleIcon.setAttribute("aria-label", isDark  ? "Light theme" : "Dark theme");
    themeToggleIcon.classList.remove("kern-icon--light-mode", "kern-icon--dark-mode");
    themeToggleIcon.classList.add(isDark ? "kern-icon--light-mode" : "kern-icon--dark-mode");
}

themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-kern-theme");
    setTheme(currentTheme === "dark" ? "light" : "dark");
});

// Use system settings
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(prefersDark ? "dark" : "light");