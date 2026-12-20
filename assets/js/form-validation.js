document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const companyInput = document.getElementById('company');
    const phoneInput = document.getElementById('phone');
    const submitBtn = document.getElementById('submit-btn');

    const nameRegex = /^[а-яА-ЯёЁ\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(input, message) {
        const errorMsg = input.parentElement.querySelector('.error-message');
        if (message) {
            input.classList.add('error');
            errorMsg.textContent = message;
        } else {
            input.classList.remove('error');
            errorMsg.textContent = '';
        }
    }

    function validateName(value) {
        if (!value) return "Обязательное поле";
        if (!nameRegex.test(value)) return "Только кириллица и пробелы";
        if (value.startsWith(' ') || value.endsWith(' ')) return "Пробел не может быть первым или последним";
        return "";
    }

    function validateEmail(value) {
        if (!value) return "Обязательное поле";
        if (!emailRegex.test(value)) return "Некорректный формат email";
        return "";
    }

    function checkFormValidity() {
        const nameError = validateName(nameInput.value);
        const emailError = validateEmail(emailInput.value);

        if (nameInput.value) {
            setError(nameInput, nameError);
        } else {
            setError(nameInput, "");
        }

        if (emailInput.value) {
            setError(emailInput, emailError);
        } else {
            setError(emailInput, "");
        }

        const isFormValid = nameError === "" && emailError === "";
        submitBtn.disabled = !isFormValid;
    }

    nameInput.addEventListener('input', checkFormValidity);
    emailInput.addEventListener('input', checkFormValidity);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        checkFormValidity();
        if (submitBtn.disabled) return;

        submitBtn.disabled = true;
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = 'Отправка...';

        const data = {
            name: nameInput.value,
            company: companyInput.value,
            email: emailInput.value,
            contact: phoneInput.value
        };

        try {
            const response = await fetch('/api/request', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                alert('Спасибо! Ваша заявка успешно отправлена.');
                form.reset();
                setError(nameInput, "");
                setError(emailInput, "");
                submitBtn.disabled = true;
            } else {
                alert('Произошла ошибка при отправке заявки. Пожалуйста, попробуйте позже.');
                console.error('Server error:', result);
                submitBtn.disabled = false;
            }
        } catch (error) {
            alert('Произошла ошибка сети. Пожалуйста, проверьте подключение.');
            console.error('Network error:', error);
            submitBtn.disabled = false;
        } finally {
            submitBtn.textContent = originalBtnText;
        }
    });
});
