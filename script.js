document.addEventListener('DOMContentLoaded', () => {
    const slideWrapper = document.querySelector('.slider-wrapper');
    const slides = document.querySelectorAll('.slide');
    const indicatorsContainer = document.getElementById('indicators');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const sliderContainer = document.getElementById('main-slider');

    let currentSlide = 0;
    let slideInterval;
    const intervalTime = 5000; // 5 seconds

    // Dynamic Indicators Generation
    function createIndicators() {
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.setAttribute('data-index', index);
            dot.addEventListener('click', () => {
                showSlide(index);
                resetInterval();
            });
            indicatorsContainer.appendChild(dot);
        });
    }

    function showSlide(index) {
        const dots = document.querySelectorAll('.dot');
        
        // Remove active class from current slide and dot
        slides[currentSlide].classList.remove('active');
        if (dots[currentSlide]) dots[currentSlide].classList.remove('active');

        // Set new current slide
        currentSlide = (index + slides.length) % slides.length;

        // Add active class to new slide and dot
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function resetInterval() {
        stopSlideInterval();
        startSlideInterval();
    }

    function startSlideInterval() {
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    function stopSlideInterval() {
        clearInterval(slideInterval);
    }

    // Event Listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    // Pause on hover
    sliderContainer.addEventListener('mouseenter', stopSlideInterval);
    sliderContainer.addEventListener('mouseleave', startSlideInterval);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetInterval();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetInterval();
        }
    });

    // Initialize
    createIndicators();
    startSlideInterval();
});
