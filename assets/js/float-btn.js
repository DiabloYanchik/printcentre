// задержка для корректной работы в паре с куки попапом. фиксит баг, когда сначала всплывает кнопка, а потом следом попап.
setTimeout(() => {
    const btn = document.querySelector('.float-btn');
    const targets = document.querySelectorAll('.request');
    const visibleTargets = new Set();

    if (btn && targets.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    visibleTargets.add(entry.target);
                } else {
                    visibleTargets.delete(entry.target);
                }
            });

            if (visibleTargets.size > 0 || document.body.classList.contains('cookie-popup-visible')) {
                btn.classList.remove('active');
            } else {
                btn.classList.add('active');
            }
        }, { threshold: 0.5 });

        targets.forEach(item => observer.observe(item));

        // в файле с куками вешается класс `cookie-popup-visible` на боди, а здесь отслеживается. это нужно для отслеживания состояния между компонентами
        const observerConfig = { attributes: true, attributeFilter: ['class'] };
        const bodyObserver = new MutationObserver((mutations) => {
            mutations.forEach((_) => {
                if (visibleTargets.size > 0 || document.body.classList.contains('cookie-popup-visible')) {
                    btn.classList.remove('active');
                } else {
                    if (visibleTargets.size === 0) {
                        btn.classList.add('active');
                    }
                }
            });
        });
        bodyObserver.observe(document.body, observerConfig);
    }
}, 1500)