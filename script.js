const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Zvýraznění aktivní stránky v navigaci
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
    }
});

// Jemné objevení projektových karet při scrollu
const projectCards = document.querySelectorAll(".project-card");

if (projectCards.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

                setTimeout(() => {
                    entry.target.style.transitionDelay = "";
                }, 1500);
            }
        });
    }, {
        threshold: 0.15
    });

    projectCards.forEach((card, index) => {
        card.classList.add("reveal");
        card.style.transitionDelay = `${index * 150}ms`;
        observer.observe(card);
    });
}