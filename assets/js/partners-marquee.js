document.addEventListener('DOMContentLoaded', () => {
    const section = document.querySelector('.partners');
    const track = document.querySelector('.partners__track');
    if (!track || !section) return;

    const firstSetLastElement = track.querySelectorAll('.partners__more-text')[0];
    if (!firstSetLastElement) return;

    const secondSetStartElement = firstSetLastElement.nextElementSibling;

    let currentTranslate = 0;
    const speed = 1.5;
    let isPaused = false;
    let hasPausedInThisCycle = false;
    let animationId = null;

    function animate() {
        if (!isPaused) {
            currentTranslate -= speed;
            track.style.transform = `translateX(${currentTranslate}px)`;

            const lastRect = firstSetLastElement.getBoundingClientRect();

            if (!hasPausedInThisCycle && lastRect.left <= 40 && lastRect.left > -100) {
                isPaused = true;
                hasPausedInThisCycle = true;
                setTimeout(() => {
                    isPaused = false;
                }, 2000);
            }

            const cycleWidth = secondSetStartElement ? secondSetStartElement.offsetLeft : track.scrollWidth / 2;

            if (Math.abs(currentTranslate) >= cycleWidth) {
                currentTranslate = 0;
                hasPausedInThisCycle = false;
                track.style.transform = `translateX(${currentTranslate}px)`;
            }
        }
        animationId = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!animationId) {
                    animate();
                }
            } else {
                if (animationId) {
                    cancelAnimationFrame(animationId);
                    animationId = null;
                }
            }
        });
    });

    observer.observe(section);
});