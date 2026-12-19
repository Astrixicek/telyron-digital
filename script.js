
// Automatický rok v patičce
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Animace sekcí při scrollování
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

document.querySelectorAll(".section").forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});

// Jemná animace projektových karet
document.querySelectorAll(".project-card").forEach((card, index) => {
    card.style.transitionDelay = `${index * 100}ms`;
});
