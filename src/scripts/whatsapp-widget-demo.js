import { WHATSAPP_WIDGET } from '../data/whatsapp-widget.js';

const LABEL = WHATSAPP_WIDGET.barLabel;

function bar(className, animate = false) {
  const animClass = animate ? ' is-anim-preview' : '';
  return `<button type="button" class="wa-demo-launch wa-demo-launch--bar ${className}${animClass}" tabindex="-1">
    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
    <span>${LABEL}</span>
  </button>`;
}

function stage(id, code, title, kicker, note, barHtml) {
  return `
    <article class="wa-demo-card" id="${id}" aria-labelledby="${id}-title">
      <div class="wa-demo-card__head">
        <p class="wa-demo-card__kicker">${kicker} · <strong>${code}</strong></p>
        <h2 class="wa-demo-card__title" id="${id}-title">${title}</h2>
        <p class="wa-demo-card__note">${note}</p>
      </div>
      <div class="wa-demo-stage" aria-hidden="true">
        <div class="wa-demo-stage__chrome">
          <span></span><span></span><span></span>
        </div>
        <div class="wa-demo-stage__content">
          <p class="wa-demo-stage__eyebrow">Meleji Homestays</p>
          <p class="wa-demo-stage__line"></p>
          <p class="wa-demo-stage__line wa-demo-stage__line--short"></p>
        </div>
        <div class="wa-demo-stage__dock">${barHtml}</div>
      </div>
    </article>`;
}

export function initWhatsAppWidgetDemo() {
  const root = document.querySelector('[data-wa-demo-mount]');
  if (!root) return;

  root.innerHTML = `
    <div class="container wa-demo-page">
      <header class="wa-demo-hero">
        <p class="editorial-eyebrow">Same pill bar</p>
        <h1>Colors, shadow &amp; motion only</h1>
        <p class="wa-demo-hero__lead">
          Shape stays the same: WhatsApp icon + “${LABEL}”. Chagua
          <strong>B1</strong>, <strong>B2</strong>, au <strong>B3</strong> (au acha <strong>Current</strong> kama unataka kuboresha tu).
        </p>
      </header>
      <div class="wa-demo-grid">
        ${stage(
          'wa-current',
          'Current',
          'Flat plugin green',
          'On site today',
          'Hakuna vivuli, ikoni inacheza kama toy, rangi #25D366 tupu.',
          bar('wa-demo-launch--current'),
        )}
        ${stage(
          'wa-b1',
          'B1',
          'Polished WhatsApp',
          'Rangi &amp; depth',
          'Gradient laini, kivuli halisi, pulse kidogo kwenye bar — ikoni imenyooka, float rahisi.',
          bar('wa-demo-launch--b1', true),
        )}
        ${stage(
          'wa-b1-live',
          'B1 (live)',
          'Polished green · no shadow',
          'On site now',
          'Gradient ya B1 kwenye bar halisi — hakuna drop shadow.',
          bar('wa-demo-launch--b1-flat', true),
        )}
        ${stage(
          'wa-b2',
          'B2',
          'Dark bar · soft gradient',
          'Alternative',
          'Brown → charcoal kwa kulinganisha.',
          bar('wa-demo-launch--b2', true),
        )}
        ${stage(
          'wa-b3',
          'B3',
          'Ivory bar',
          'Soft luxury',
          'Cream + maandishi brown, ikoni ya kijani peke yake, mstari wa gold, hover inang’aa kidogo.',
          bar('wa-demo-launch--b3', true),
        )}
      </div>
    </div>`;
}