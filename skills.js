// Animate skill bars on scroll
const animateSkillBars = function(entries, observer) {
    const [entry] = entries;
    
    if (!entry.isIntersecting) return;
    
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
    });
    
    observer.unobserve(entry.target);
};

const skillsObserver = new IntersectionObserver(animateSkillBars, {
    root: null,
    threshold: 0.3,
});

const skillsSection = document.getElementById('skills');
if (skillsSection) {
    skillsObserver.observe(skillsSection);
}