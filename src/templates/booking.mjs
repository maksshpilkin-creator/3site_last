import { priceLabel, services } from '../data/services.mjs';
import { hours, mapsUrl } from '../data/studio.mjs';
import { escapeHtml } from './layout.mjs';

export function appointmentSection() {
  const choices = services.map(service => `<label class="booking-choice">
    <input type="checkbox" name="service" value="${escapeHtml(service.slug)}" aria-describedby="booking-choice-error">
    <span>${escapeHtml(service.name)} <span class="booking-price">${priceLabel(service)}</span></span>
  </label>`).join('\n');

  return `<section class="shell section" aria-labelledby="booking">
    <div class="appointment-layout">
      <div class="appointment-main">
        <h2 id="booking">Расчёт стоимости</h2>
        <p class="booking-note" id="booking-note">Демоверсия. Используйте вымышленные данные. Форма ничего не отправляет и не бронирует время.</p>
        <p class="booking-note" data-booking-fallback>Для работы формы включите JavaScript. <a href="/pricing">Смотреть цены</a></p>
        <form class="booking-form" data-booking-form method="post" autocomplete="off" novalidate hidden aria-labelledby="booking" aria-describedby="booking-note">
          <section class="booking-step" data-booking-step>
            <p class="meta booking-progress">Шаг 1 из 3</p>
            <h3 tabindex="-1">Что нужно сделать?</h3>
            <fieldset class="booking-group">
              <legend>Выберите одну или несколько услуг</legend>
              <p class="booking-hint">Указаны ориентировочные цены.</p>
              <div class="booking-options">${choices}</div>
            </fieldset>
            <p class="booking-error" id="booking-choice-error"></p>
          </section>
          <section class="booking-step" data-booking-step hidden>
            <p class="meta booking-progress">Шаг 2 из 3</p>
            <h3 tabindex="-1">Расскажите об автомобиле</h3>
            <div class="booking-field">
              <label for="booking-car">Марка и модель</label>
              <input id="booking-car" name="car" maxlength="100" placeholder="Например, BMW X3" required aria-describedby="booking-car-error">
              <p class="booking-error" id="booking-car-error"></p>
            </div>
            <div class="booking-field">
              <label for="booking-zones">Задача и детали автомобиля</label>
              <textarea id="booking-zones" name="zones" rows="3" maxlength="500" required placeholder="Например, защитить капот и передний бампер" aria-describedby="booking-zones-error"></textarea>
              <p class="booking-error" id="booking-zones-error"></p>
            </div>
          </section>
          <section class="booking-step" data-booking-step hidden>
            <p class="meta booking-progress">Шаг 3 из 3</p>
            <h3 tabindex="-1">Контакт для расчёта</h3>
            <ul class="booking-estimate" data-prices></ul>
            <p class="booking-hint">Цены по отдельным услугам. Точную стоимость всех работ уточняйте в студии.</p>
            <div class="booking-fields">
              <div class="booking-field">
                <label for="booking-name">Вымышленное имя</label>
                <input id="booking-name" name="customer" maxlength="100" required aria-describedby="booking-name-error">
                <p class="booking-error" id="booking-name-error"></p>
              </div>
              <div class="booking-field">
                <label for="booking-phone">Пример телефона</label>
                <input id="booking-phone" name="phone" type="tel" placeholder="+7 000 000-00-00" maxlength="30" required aria-describedby="booking-phone-error">
                <p class="booking-error" id="booking-phone-error"></p>
              </div>
            </div>
          </section>
          <div class="actions">
            <button class="button button-outline" type="button" data-booking-back hidden>Назад</button>
            <button class="button" type="submit">Указать автомобиль</button>
          </div>
          <p class="visually-hidden" data-booking-status role="status"></p>
        </form>
        <section class="booking-result" data-booking-result hidden>
          <h3 tabindex="-1">Демонстрация завершена</h3>
          <p>Данные очищены. Заявка в студию не отправлена.</p>
          <div class="actions"><button class="button button-outline" type="button" data-booking-reset>Начать заново</button></div>
        </section>
      </div>
      <aside class="appointment-aside" aria-labelledby="before-you-visit">
        <h3 id="before-you-visit">CCS-Detailing</h3>
        <p>Краснодар, ул. 1 Мая, 210<br>Подземный паркинг, этаж 0</p>
        <p>${hours}<br>Воскресенье — выходной</p>
        <p>Визит по предварительной записи. Есть парковка и Wi-Fi.</p>
        <ul class="booking-links">
          <li><a href="tel:+79180904289">+7 (918) 090-42-89</a></li>
          <li><a href="https://t.me/CCS_Detailing" rel="noreferrer">Администратор в Telegram</a></li>
          <li><a href="https://wa.me/79180904289" rel="noreferrer">WhatsApp</a></li>
          <li><a href="https://t.me/ccsdetailing" rel="noreferrer">Работы в Telegram</a></li>
          <li><a href="${mapsUrl}" rel="noreferrer">Студия на Яндекс Картах</a></li>
        </ul>
      </aside>
    </div>
  </section>`;
}
