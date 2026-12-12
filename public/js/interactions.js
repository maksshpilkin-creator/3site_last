function enableMobileMenu(menu) {
  const toggle = menu.querySelector('summary');
  const mobile = matchMedia('(max-width: 809px)');

  document.addEventListener('keydown', event => {
    if (!menu.open || event.key !== 'Escape') return;
    event.preventDefault();
    menu.open = false;
    toggle.focus();
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
  mobile.addEventListener('change', () => { menu.open = false; });
}

function enableBooking(form) {
  const steps = [...form.querySelectorAll('[data-booking-step]')];
  const submitLabels = ['Указать автомобиль', 'Перейти к контактам', 'Завершить демо'];
  const back = form.querySelector('[data-booking-back]');
  const submit = form.querySelector('[type=submit]');
  const result = document.querySelector('[data-booking-result]');
  const status = form.querySelector('[data-booking-status]');
  const fields = form.elements;
  const services = [...fields.service];
  const selected = new URLSearchParams(location.search).get('service');
  const initial = services.find(control => control.value === selected);
  if (initial) initial.checked = true;
  let stepIndex = 0;

  function phoneError() {
    const value = fields.phone.value.trim();
    const digits = value.replace(/\D/g, '');
    return /^\+?[\d ().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15
      ? '' : 'Введите пример номера телефона от 7 до 15 цифр.';
  }

  const checks = [
    [{
      controls: services, errorId: 'booking-choice-error',
      message: () => services.some(control => control.checked) ? '' : 'Выберите хотя бы одну услугу.',
    }],
    [
      { controls: [fields.car], errorId: 'booking-car-error',
        message: () => fields.car.value.trim() ? '' : 'Укажите марку и модель автомобиля.' },
      { controls: [fields.zones], errorId: 'booking-zones-error',
        message: () => fields.zones.value.trim() ? '' : 'Опишите задачу или укажите детали автомобиля.' },
    ],
    [
      { controls: [fields.customer], errorId: 'booking-name-error',
        message: () => fields.customer.value.trim() ? '' : 'Введите вымышленное имя.' },
      { controls: [fields.phone], errorId: 'booking-phone-error', message: phoneError },
    ],
  ];

  function validate(index, showAll = true) {
    let firstError;
    for (const { controls, errorId, message } of checks[index]) {
      const error = document.getElementById(errorId);
      if (!showAll && !error.textContent) continue;
      const text = message();
      error.textContent = text;
      for (const control of controls) {
        if (text) control.setAttribute('aria-invalid', 'true');
        else control.removeAttribute('aria-invalid');
      }
      if (text && !firstError) firstError = { control: controls[0], text };
    }
    return firstError;
  }

  function showStep(index, focus = steps[index].querySelector('h3')) {
    stepIndex = index;
    steps.forEach((step, position) => { step.hidden = position !== index; });
    back.hidden = index === 0;
    if (index === 2) {
      const prices = services.filter(control => control.checked).map(control => {
        const item = document.createElement('li');
        item.textContent = control.labels[0].textContent.trim();
        return item;
      });
      form.querySelector('[data-prices]').replaceChildren(...prices);
    }
    submit.textContent = submitLabels[index];
    focus.focus();
  }

  form.addEventListener('input', () => {
    status.textContent = '';
    validate(stepIndex, false);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const last = stepIndex === steps.length - 1;

    for (let index = last ? 0 : stepIndex; index <= stepIndex; index += 1) {
      const error = validate(index);
      if (!error) continue;
      if (document.activeElement === error.control) status.textContent = error.text;
      showStep(index, error.control);
      return;
    }

    if (!last) {
      showStep(stepIndex + 1);
      return;
    }
    form.reset();
    form.hidden = true;
    result.hidden = false;
    result.querySelector('h3').focus();
  });
  back.addEventListener('click', () => showStep(stepIndex - 1));
  result.querySelector('[data-booking-reset]').addEventListener('click', () => {
    result.hidden = true;
    form.hidden = false;
    showStep(0);
  });

  document.querySelector('[data-booking-fallback]').hidden = true;
  form.hidden = false;
}

const menu = document.querySelector('.mobile-menu');
if (menu) enableMobileMenu(menu);

const form = document.querySelector('[data-booking-form]');
if (form) enableBooking(form);
