document.addEventListener('DOMContentLoaded', function() {
    const cookiePopup = document.querySelector('.cookie-popup');
    const cookieBtn = document.querySelector('.cookie-popup__button');
    const floatBtn = document.querySelector('.float-btn');

    if (!localStorage.getItem('cookiesAccepted')) {
        setTimeout(() => {
            cookiePopup.classList.add('active');
            updateFloatBtnVisibility(); 
        }, 1000);
    } else {
        cookiePopup.classList.remove('active');
        updateFloatBtnVisibility();
    }

    if (cookieBtn) {
        cookieBtn.addEventListener('click', function() {
            localStorage.setItem('cookiesAccepted', 'true');
            cookiePopup.classList.remove('active');
            updateFloatBtnVisibility();
        });
    }

    function updateFloatBtnVisibility() {
        if (!floatBtn) return;

        if (cookiePopup.classList.contains('active')) {
            document.body.classList.add('cookie-popup-visible');
        } else {
            document.body.classList.remove('cookie-popup-visible');
        }
    }
});