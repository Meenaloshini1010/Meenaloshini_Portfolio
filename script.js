// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
});

const links = nav.querySelectorAll("a");

links.forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", false);
}));

// Highlight the menu link for the section on screen
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.toggle(
            "active", link.getAttribute("href") === "#" + entry.target.id
        ));
    });
}, { rootMargin: "-40% 0px -55% 0px" });

document.querySelectorAll("main section").forEach(s => observer.observe(s));
