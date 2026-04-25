// Setup Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Custom Cursor
const cursor = document.querySelector('.cursor');
const links = document.querySelectorAll('a, .p-box');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
    });
});

links.forEach(link => {
    link.addEventListener('mouseenter', () => cursor.classList.add('active'));
    link.addEventListener('mouseleave', () => cursor.classList.remove('active'));
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Title Reveal
gsap.to(".hero-title .word", {
    y: "0%",
    duration: 1,
    stagger: 0.2,
    ease: "power4.out",
    delay: 0.2
});

gsap.from(".hero-subtitle, .hero-tagline", {
    y: 20,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
    delay: 1
});

// Parallax Stats
gsap.utils.toArray('.stat-box').forEach(box => {
    const speed = box.dataset.speed;
    gsap.to(box, {
        y: () => -50 * speed,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });
});

// Project Cards Parallax
gsap.utils.toArray('.project-card').forEach(card => {
    const speed = card.dataset.speed;
    gsap.to(card, {
        y: () => -100 * speed,
        ease: "none",
        scrollTrigger: {
            trigger: ".projects",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
});

// Section Title Reveal
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        x: -50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: title,
            start: "top 80%",
        }
    });
});

// Skill Tags Stagger
gsap.from(".skill-tag", {
    y: 20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    scrollTrigger: {
        trigger: ".skills-container",
        start: "top 80%"
    }
});

// Marquee Animation
gsap.to(".marquee", {
    xPercent: -50,
    ease: "none",
    duration: 10,
    repeat: -1
});

// Rotate starburst
gsap.to(".starburst", {
    rotation: 360,
    duration: 15,
    repeat: -1,
    ease: "none"
});

// Parallax shapes
gsap.utils.toArray('.floating-shape').forEach(shape => {
    const speed = shape.dataset.speed;
    gsap.to(shape, {
        y: () => -150 * speed,
        rotation: () => 90 * speed,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });
});

// Modal Logic
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.getElementById('closeModal');
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        // Copy card content
        modalBody.innerHTML = card.innerHTML;
        // Show modal
        modal.classList.add('active');
        // Pause scroll
        lenis.stop();
    });
});

const closeModal = () => {
    modal.classList.remove('active');
    lenis.start(); // Resume scroll
};

closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});
