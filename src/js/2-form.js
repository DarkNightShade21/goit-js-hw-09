const STORAGE_KEY = 'feedback-form-state';

const formState = {
  email: '',
  message: '',
};

const form = document.querySelector('.feedback-form');

const savedData = localStorage.getItem(STORAGE_KEY);
if (savedData) {
  try {
    const parsedData = JSON.parse(savedData);
    formState.email = parsedData.email ?? '';
    formState.message = parsedData.message ?? '';

    form.elements.email.value = formState.email;
    form.elements.message.value = formState.message;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.addEventListener('input', event => {
  const { name, value } = event.target;
  if (!(name in formState)) {
    return;
  }

  formState[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  const trimmedEmail = form.elements.email.value.trim();
  const trimmedMessage = form.elements.message.value.trim();

  formState.email = trimmedEmail;
  formState.message = trimmedMessage;

  if (!trimmedEmail || !trimmedMessage) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formState });

  localStorage.removeItem(STORAGE_KEY);
  formState.email = '';
  formState.message = '';
  form.reset();
});