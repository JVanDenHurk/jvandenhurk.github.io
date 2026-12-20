const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');


// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
})

// Intersection Observer for subtle animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions)
document.querySelectorAll('.cert-card, .project-card, .blog-card').forEach(card => {
    observer.observe(card);
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Awards & Recognition carousel
(() => {
    const track = document.getElementById('award-track');
    const controls = document.querySelector('#awards .award-carousel-controls');
    const cards = Array.from(track.children);
    const prev = controls.querySelector('.award-prev');
    const next = controls.querySelector('.award-next');
    const dots = controls.querySelector('.award-dots');
    const status = document.querySelector('#awards .award-position');
    const mobile = window.matchMedia('(max-width: 768px)');
    let current = 0;
    const visible = () => mobile.matches ? 1 : 2;
    const last = () => Math.max(0, cards.length - visible());
    const position = i => cards[i].offsetLeft - cards[0].offsetLeft;
    function sync() {
        let nearest = 0;
        for (let i = 1; i <= last(); i++) {
            if (Math.abs(position(i) - track.scrollLeft) < Math.abs(position(nearest) - track.scrollLeft)) nearest = i;
        }
        current = nearest;
        prev.disabled = current === 0;
        next.disabled = current === last();
        Array.from(dots.children).forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
        const label = 'Showing ' + (current + 1) + '–' + Math.min(cards.length, current + visible()) + ' of ' + cards.length + ' awards';
        if (status.textContent !== label) status.textContent = label;
    }
    function go(i) {
        current = Math.max(0, Math.min(last(), i));
        track.scrollTo({left: position(current)});
    }
    function rebuild() {
        dots.replaceChildren();
        for (let i = 0; i <= last(); i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.setAttribute('aria-label', 'Show awards starting at ' + (i + 1));
            dot.addEventListener('click', () => go(i));
            dots.append(dot);
        }
        sync();
    }
    prev.addEventListener('click', () => go(current - 1));
    next.addEventListener('click', () => go(current + 1));
    track.addEventListener('scroll', sync, {passive: true});
    track.addEventListener('keydown', e => {
        if (e.target !== track) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            go(current + (e.key === 'ArrowRight' ? 1 : -1));
        }
    });
    mobile.addEventListener('change', rebuild);
    window.addEventListener('resize', sync);
    rebuild();
    controls.hidden = false;
})();
