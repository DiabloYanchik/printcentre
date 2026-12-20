document.addEventListener('DOMContentLoaded', () => {
    const widget = document.querySelector('.promo-widget');
    if (widget) {
        widget.addEventListener('click', () => {
            widget.classList.toggle('active');
        });
    }
});
