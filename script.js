// Aktuální rok v patičce
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Jemné objevení projektových karet při scrollu
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);

            // po dokončení animace zrušíme zpoždění, aby hover reagoval hned
            setTimeout(() => {
                entry.target.style.transitionDelay = "";
            }, 1500);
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