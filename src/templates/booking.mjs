import { services } from '../data/services.mjs';
import { packages } from '../data/studio.mjs';
import { escapeHtml } from './layout.mjs';

const windows = ['08:00–11:00', '11:00–14:00', '14:00–17:00', '17:00–19:00'];

function options(type, name, items, errorId) {
  return items.map(({ label, value, checked }) => `<label class="booking-choice">
    <input type="${type}" name="${name}" value="${escapeHtml(value)}"${checked ? ' checked' : ''}${name === 'window' ? ' required' : ''}${errorId ? ` aria-describedby="${errorId}"` : ''}>
    <span>${escapeHtml(label)}</span>
  </label>`).join('\n');
}

export function appointmentSection() {
  const treatments = services.map(({ name, slug }) => ({ label: name, value: slug }));
  const offers = [
    { label: 'No package', value: 'none', checked: true },
    ...packages.map(({ name, price }) => ({ label: `${name} · ${price}`, value: name })),
  ];
  const timeSlots = windows.map(window => ({ label: window, value: window }));
  const methods = [
    { label: 'Email', value: 'email', checked: true },
    { label: 'Text message', value: 'sms' },
    { label: 'Phone call', value: 'call' },
    { label: 'Calendar invite', value: 'calendar' },
  ];

  return `<section class="shell section" aria-labelledby="booking">
    <div class="appointment-layout">
      <div class="appointment-main">
        <h2 id="booking">Booking demo</h2>
        <p class="booking-note" id="booking-note">Use sample details for this local demo. Your entries stay in this form.</p>
        <p class="booking-note" data-booking-fallback>The booking demo requires JavaScript.</p>
        <form class="booking-form" data-booking-form method="post" autocomplete="off" novalidate hidden aria-labelledby="booking" aria-describedby="booking-note">
          <section class="booking-step" data-booking-step>
            <p class="meta booking-progress" aria-hidden="true">Step 1 of 3</p>
            <h3 tabindex="-1"><span class="visually-hidden">Step 1 of 3. </span>Choose your services</h3>
            <fieldset class="booking-group">
              <legend>Individual services</legend>
              <div class="booking-options">${options('checkbox', 'service', treatments, 'booking-choice-error')}</div>
            </fieldset>
            <fieldset class="booking-group">
              <legend>Package</legend>
              <div class="booking-options">${options('radio', 'package', offers, 'booking-choice-error')}</div>
            </fieldset>
            <p class="booking-error" id="booking-choice-error"></p>
          </section>
          <section class="booking-step" data-booking-step hidden>
            <p class="meta booking-progress" aria-hidden="true">Step 2 of 3</p>
            <h3 tabindex="-1"><span class="visually-hidden">Step 2 of 3. </span>Pick a date and time</h3>
            <div class="booking-field">
              <label for="booking-date">Date</label>
              <p class="booking-hint" id="booking-date-hint">Demo dates are Tuesday through Sunday.</p>
              <input id="booking-date" type="date" name="date" required aria-describedby="booking-date-hint booking-date-error">
              <p class="booking-error" id="booking-date-error"></p>
            </div>
            <fieldset class="booking-group">
              <legend>Time window</legend>
              <div class="booking-options">${options('radio', 'window', timeSlots, 'booking-window-error')}</div>
              <p class="booking-error" id="booking-window-error"></p>
            </fieldset>
          </section>
          <section class="booking-step" data-booking-step hidden>
            <p class="meta booking-progress" aria-hidden="true">Step 3 of 3</p>
            <h3 tabindex="-1"><span class="visually-hidden">Step 3 of 3. </span>Enter sample details</h3>
            <div class="booking-fields">
              <div class="booking-field">
                <label for="booking-name">Name</label>
                <input id="booking-name" name="name" maxlength="100" required aria-describedby="booking-name-error">
                <p class="booking-error" id="booking-name-error"></p>
              </div>
              <div class="booking-field">
                <label for="booking-email">Email</label>
                <input id="booking-email" name="email" type="email" spellcheck="false" maxlength="254" required aria-describedby="booking-email-error">
                <p class="booking-error" id="booking-email-error"></p>
              </div>
            </div>
            <fieldset class="booking-group">
              <legend>Confirmation preference</legend>
              <div class="booking-options">${options('radio', 'confirm', methods)}</div>
            </fieldset>
            <div class="booking-fields">
              <div class="booking-field">
                <label for="booking-phone">Phone <span class="booking-hint" data-phone-optional>(optional)</span></label>
                <input id="booking-phone" name="phone" type="tel" maxlength="30" aria-describedby="booking-phone-error">
                <p class="booking-error" id="booking-phone-error"></p>
              </div>
              <div class="booking-field">
                <label for="booking-car">Car <span class="booking-hint">(optional)</span></label>
                <input id="booking-car" name="car" maxlength="100">
              </div>
            </div>
            <div class="booking-field">
              <label for="booking-message">Message <span class="booking-hint">(optional)</span></label>
              <textarea id="booking-message" name="message" rows="3" maxlength="500"></textarea>
            </div>
          </section>
          <div class="actions">
            <button class="button button-outline" type="button" data-booking-back hidden>Back</button>
            <button class="button" type="submit">Choose a time</button>
          </div>
          <p class="visually-hidden" data-booking-status role="status"></p>
        </form>
        <section class="booking-result" data-booking-result hidden>
          <h3 lang="ru" tabindex="-1">Демонстрация завершена</h3>
          <div class="actions"><button class="button button-outline" type="button" data-booking-reset>Try again</button></div>
        </section>
      </div>
      <aside class="appointment-aside" aria-labelledby="before-you-visit">
        <h3 id="before-you-visit">Plan a visit</h3>
        <p>Check what each treatment covers and how long it takes. Packages group several treatments in one visit.</p>
        <ul class="booking-links">
          <li><a href="/services">Browse services</a></li>
          <li><a href="/pricing">See pricing</a></li>
          <li><a href="/about">About the studio</a></li>
        </ul>
      </aside>
    </div>
  </section>`;
}
