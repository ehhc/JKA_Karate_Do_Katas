const navLinks = document.querySelectorAll(
    ".site-nav a.nav-link[href^='#']"
);

function setActiveNavLink(activeLink) {
    navLinks.forEach((link) => {
        link.removeAttribute("aria-current");
    });

    if (activeLink) {
        activeLink.setAttribute("aria-current", "page");
    }
}

function openGroupForHash() {
    const hash = window.location.hash;

    if (!hash) return;

    const targetLink = document.querySelector(
        '.site-nav a.nav-link[href="' + hash + '"]'
    );

    if (!targetLink) return;

    const group = targetLink.closest("details.nav-group");

    if (group) {
        group.open = true;
    }

    setActiveNavLink(targetLink);
}

// Aktiven Menüpunkt beim Anklicken aktualisieren.
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        setActiveNavLink(link);
    });
});

// Passende Menügruppe bei direktem Abschnittsaufruf öffnen.
window.addEventListener("hashchange", openGroupForHash);
openGroupForHash();