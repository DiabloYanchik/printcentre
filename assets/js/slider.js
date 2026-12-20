document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.process-slider__track');
    const prevBtn = document.querySelector('.slider-btn--prev');
    const nextBtn = document.querySelector('.slider-btn--next');
    const slides = Array.from(document.querySelectorAll('.process-slider__slide'));

    if (!track || !prevBtn || !nextBtn || slides.length === 0) return;

    let currentIndex = 0;

    const updateSlider = () => {
        const slideWidth = slides[0].offsetWidth + parseInt(window.getComputedStyle(slides[0]).marginRight);
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        
        prevBtn.disabled = currentIndex === 0;
        
        const viewportWidth = document.querySelector('.process-slider__viewport').offsetWidth;
        const visibleSlides = Math.floor(viewportWidth / (slides[0].offsetWidth));
        nextBtn.disabled = currentIndex >= slides.length - visibleSlides;
    };

    nextBtn.addEventListener('click', () => {
        const viewportWidth = document.querySelector('.process-slider__viewport').offsetWidth;
        const visibleSlides = Math.floor(viewportWidth / (slides[0].offsetWidth));
        
        if (currentIndex < slides.length - visibleSlides) {
            currentIndex++;
            updateSlider();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    updateSlider();

    window.addEventListener('resize', updateSlider);

    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let animationID;

    const viewport = document.querySelector('.process-slider__viewport');
    
    viewport.oncontextmenu = function(event) {
        event.preventDefault();
        event.stopPropagation();
        return false;
    }

    function touchStart(index) {
        return function(event) {
            isDragging = true;
            startPos = getPositionX(event);
            animationID = requestAnimationFrame(animation);
            viewport.classList.add('grabbing');
            track.style.transition = 'none';
        }
    }

    function touchEnd() {
        isDragging = false;
        cancelAnimationFrame(animationID);
        viewport.classList.remove('grabbing');
        track.style.transition = 'transform 0.5s ease-in-out';

        const movedBy = currentTranslate - prevTranslate;

        if (movedBy < -100 && currentIndex < slides.length - 1) {
             currentIndex += 1;
        } else if (movedBy > 100 && currentIndex > 0) {
             currentIndex -= 1;
        }

        updateSlider();
    }

    function touchMove(event) {
        if (isDragging) {
            const currentPosition = getPositionX(event);
            const currentSlideWidth = slides[0].offsetWidth + parseInt(window.getComputedStyle(slides[0]).marginRight);
            const diff = currentPosition - startPos;
            
            const baseTranslate = -(currentIndex * currentSlideWidth);
            currentTranslate = baseTranslate + diff;
        }
    }

    function getPositionX(event) {
        return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
    }

    function animation() {
        if(isDragging) {
            track.style.transform = `translateX(${currentTranslate}px)`;
            requestAnimationFrame(animation);
        }
    }

    function setPositionByIndex() {
        const slideWidth = slides[0].offsetWidth + parseInt(window.getComputedStyle(slides[0]).marginRight);
        prevTranslate = -(currentIndex * slideWidth);
        currentTranslate = prevTranslate;
    }

    viewport.addEventListener('touchstart', (e) => { touchStart(currentIndex)(e); setPositionByIndex(); });
    viewport.addEventListener('touchend', touchEnd);
    viewport.addEventListener('touchmove', touchMove);

    viewport.addEventListener('mousedown', (e) => { touchStart(currentIndex)(e); setPositionByIndex(); });
    viewport.addEventListener('mouseup', touchEnd);
    viewport.addEventListener('mouseleave', () => { if(isDragging) touchEnd() });
    viewport.addEventListener('mousemove', touchMove);

});