const slides = document.querySelectorAll('.slide');
let index = 0;

setInterval(() => {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
}, 4000);

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('closeModal');
    const signUpBtn = document.getElementById('signUpBtn'); 
    const form = document.getElementById('registrationForm');

    if (!localStorage.getItem('isRegistered')) {
        setTimeout(() => {
            if (modal.style.display !== 'flex') {
                openModal();
            }
        }, 10000);
    }

    function openModal() {
        modal.style.display = 'flex';
    }

    function closeModal() {
        modal.style.display = 'none';
    }

    signUpBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;

        const passValidation = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;

        if (!passValidation.test(password)) {
            alert("Ошибка: Пароль должен быть не менее 8 знаков, содержать хотя бы одну цифру и один специальный символ.");
            return;
        }

        const user = {
            name: name,
            email: email,
            password: password 
        };

        localStorage.setItem('userData', JSON.stringify(user));
        localStorage.setItem('isRegistered', 'true');

        alert("Успешная регистрация!");
        closeModal();
    });
});