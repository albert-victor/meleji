import { escapeHtml } from '../utils/html.js';
import { WHATSAPP_WIDGET, buildKelvinWhatsAppHref } from '../data/whatsapp-widget.js';

export function renderWhatsAppWidget() {
  const waHref = buildKelvinWhatsAppHref();
  const { barLabel, name, status, portraitSrc, intro, question } = WHATSAPP_WIDGET;

  return `
    <div class="wa-widget" data-wa-widget>
      <div class="wa-widget__panel" id="wa-widget-panel" data-wa-panel hidden>
        <header class="wa-widget__head">
          <div class="wa-widget__identity">
            <img
              class="wa-widget__avatar"
              src="${escapeHtml(portraitSrc)}"
              alt=""
              width="48"
              height="48"
              decoding="async"
              loading="lazy"
              data-photo-wash="off"
            />
            <div class="wa-widget__who">
              <p class="wa-widget__title">${escapeHtml(name)}</p>
              <p class="wa-widget__status">
                <span class="wa-widget__status-dot" aria-hidden="true"></span>
                ${escapeHtml(status)}
              </p>
            </div>
          </div>
          <button type="button" class="wa-widget__close" data-wa-close aria-label="Close chat">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </header>
        <div class="wa-widget__body">
          <p class="wa-widget__day" aria-hidden="true">Today</p>
          <div class="wa-widget__thread" role="log" aria-live="polite" aria-relevant="additions">
            <div class="wa-widget__typing" data-wa-typing aria-hidden="true">
              <span class="wa-widget__typing-dot"></span>
              <span class="wa-widget__typing-dot"></span>
              <span class="wa-widget__typing-dot"></span>
            </div>
            <div class="wa-widget__bubble" data-wa-bubble>
              <p>${escapeHtml(intro)}</p>
            </div>
            <div class="wa-widget__bubble" data-wa-bubble>
              <p>${escapeHtml(question)}</p>
            </div>
          </div>
        </div>
        <div class="wa-widget__foot">
          <a
            class="wa-widget__continue"
            href="${escapeHtml(waHref)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
            <span>Continue on WhatsApp</span>
            <i class="fa-solid fa-arrow-up-right-from-square wa-widget__continue-icon" aria-hidden="true"></i>
          </a>
        </div>
      </div>
      <button
        type="button"
        class="wa-widget__launcher"
        data-wa-toggle
        aria-expanded="false"
        aria-controls="wa-widget-panel"
        aria-label="Open chat – ${escapeHtml(barLabel)}"
      >
        <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
        <span>${escapeHtml(barLabel)}</span>
      </button>
    </div>`;
}