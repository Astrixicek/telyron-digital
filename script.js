
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".project-card").forEach((card, index) => {
    card.classList.add("reveal");
    card.style.transitionDelay = `${index * 150}ms`;
    observer.observe(card);
});

// Jemná animace projektových karet
document.querySelectorAll(".project-card").forEach((card, index) => {
    card.style.transitionDelay = `${index * 100}ms`;
});
