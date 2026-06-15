// Navbar scroll effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Slider scrolling functionality
const sliders = document.querySelectorAll('.slider-container');

sliders.forEach(container => {
    const slider = container.querySelector('.slider');
    const leftArrow = container.querySelector('.slider-arrow.left');
    const rightArrow = container.querySelector('.slider-arrow.right');

    if (!slider || !leftArrow || !rightArrow) return;

    // Scroll amount is roughly one view width
    const scrollAmount = window.innerWidth * 0.8;

    leftArrow.addEventListener('click', () => {
        slider.scrollBy({
            top: 0,
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    rightArrow.addEventListener('click', () => {
        slider.scrollBy({
            top: 0,
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
});
