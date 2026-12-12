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
  const submitLabels = ['Choose a time', 'Enter contact details', 'Complete demo'];
  const back = form.querySelector('[data-booking-back]');
  const submit = form.querySelector('[type=submit]');
  const result = document.querySelector('[data-booking-result]');
  const status = form.querySelector('[data-booking-status]');
  const phoneOptional = form.querySelector('[data-phone-optional]');
  const fields = form.elements;
  const { date, email, phone } = fields;
  const services = [...fields.service];
  const packages = [...fields.package];
  let stepIndex = 0;

  function updateDateMinimum() {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
    date.min = localDate.toISOString().slice(0, 10);
  }

  function updatePhoneRequirement() {
    phone.required = ['sms', 'call'].includes(fields.confirm.value);
    phoneOptional.hidden = phone.required;
  }

  function dateError() {
    if (!date.value) return 'Choose a date.';
    if (date.validity.rangeUnderflow) return 'Choose today or a later date.';
    if (new Date(date.valueAsNumber).getUTCDay() === 1) return 'Choose a date from Tuesday through Sunday.';
    return '';
  }

  function phoneError() {
    const value = phone.value.trim();
    if (!value) return phone.required ? 'Enter a sample phone number for this confirmation method.' : '';
    const digits = value.replace(/\D/g, '');
    return /^\+?[\d ().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15
      ? '' : 'Enter a sample phone number with 7 to 15 digits.';
  }

  const checks = [
    [{
      controls: [...services, ...packages], errorId: 'booking-choice-error',
      message: () => services.some(control => control.checked) || fields.package.value !== 'none'
        ? '' : 'Choose at least one service or a package.',
    }],
    [
      { controls: [date], errorId: 'booking-date-error', message: dateError },
      { controls: [...fields.window], errorId: 'booking-window-error',
        message: () => fields.window.value ? '' : 'Choose a time window.' },
    ],
    [
      { controls: [fields.name], errorId: 'booking-name-error',
        message: () => fields.name.value.trim() ? '' : 'Enter a sample name.' },
      { controls: [email], errorId: 'booking-email-error',
        message: () => email.validity.valid ? '' : 'Enter an email address such as alex@example.com.' },
      { controls: [phone], errorId: 'booking-phone-error', message: phoneError },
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
    submit.textContent = submitLabels[index];
    focus.focus();
  }

  form.addEventListener('input', () => {
    updatePhoneRequirement();
    status.textContent = '';
    validate(stepIndex, false);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    updateDateMinimum();
    updatePhoneRequirement();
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
    updateDateMinimum();
    updatePhoneRequirement();
    result.hidden = true;
    form.hidden = false;
    showStep(0);
  });

  updateDateMinimum();
  updatePhoneRequirement();
  document.querySelector('[data-booking-fallback]').hidden = true;
  form.hidden = false;
}

const menu = document.querySelector('.mobile-menu');
if (menu) enableMobileMenu(menu);

const form = document.querySelector('[data-booking-form]');
if (form) enableBooking(form);
