// Модальное окно

const modal = document.getElementById('spaceModal');
const openButton = document.getElementById('openModal');
const closeButton = document.getElementById('closeModal');

openButton.addEventListener('click', () => {
  modal.showModal();
});

closeButton.addEventListener('click', () => {
  modal.close();
});

modal.addEventListener('click', (event) => {
  if (event.target !== modal) return;

  const rect = modal.getBoundingClientRect();

  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  ) {
    modal.close();
  }
});

// Валидация формы

const form = document.getElementById('applicationForm');

if (form) {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const result = document.getElementById('formResult');

  function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');
  }

  function clearError(input, errorId) {
    document.getElementById(errorId).textContent = '';
    input.classList.remove('invalid');
    input.removeAttribute('aria-invalid');
  }

  function validateName() {
    if (nameInput.value.trim().length < 2) {
      showError(
        nameInput,
        'nameError',
        'Введите имя из двух или более символов.'
      );
      return false;
    }

    clearError(nameInput, 'nameError');
    return true;
  }

  function validateEmail() {
    const email = emailInput.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(email)) {
      showError(
        emailInput,
        'emailError',
        'Введите корректный email.'
      );
      return false;
    }

    clearError(emailInput, 'emailError');
    return true;
  }

  function validateMessage() {
    if (messageInput.value.trim().length < 10) {
      showError(
        messageInput,
        'messageError',
        'Сообщение должно содержать минимум 10 символов.'
      );
      return false;
    }

    clearError(messageInput, 'messageError');
    return true;
  }

  nameInput.addEventListener('input', () => {
    validateName();
    result.textContent = '';
  });

  emailInput.addEventListener('input', () => {
    validateEmail();
    result.textContent = '';
  });

  messageInput.addEventListener('input', () => {
    validateMessage();
    result.textContent = '';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    result.textContent = '';

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      form.querySelector('.invalid')?.focus();
      return;
    }

    result.textContent = '✓ Данные успешно проверены!';
  });
}
