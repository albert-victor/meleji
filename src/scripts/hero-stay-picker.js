const MONTH_LABELS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** @type {HTMLElement | null} */
let modalRoot = null;

function isoFromParts(year, monthIndex, day) {
  const mm = String(monthIndex + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

function formatChipDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return '';
  return `${d} ${MONTH_SHORT[m - 1] ?? m}`;
}

function addDaysIso(iso, days) {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  return isoFromParts(date.getFullYear(), date.getMonth(), date.getDate());
}

function ensureModal() {
  if (modalRoot) return modalRoot;
  modalRoot = document.createElement('div');
  modalRoot.className = 'stay-picker-modal';
  modalRoot.hidden = true;
  modalRoot.innerHTML = `
    <button type="button" class="stay-picker-modal__backdrop" data-stay-picker-close aria-label="Close"></button>
    <div class="stay-picker-modal__panel" role="dialog" aria-modal="true" aria-labelledby="stay-picker-title">
      <header class="stay-picker-modal__head">
        <h2 class="stay-picker-modal__title" id="stay-picker-title"></h2>
        <button type="button" class="stay-picker-modal__close" data-stay-picker-close aria-label="Close">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </header>
      <div class="stay-picker-modal__body" data-stay-picker-body></div>
      <footer class="stay-picker-modal__foot" data-stay-picker-foot hidden>
        <button type="button" class="stay-picker-modal__done btn btn--round" data-stay-picker-done>Done</button>
      </footer>
    </div>`;
  document.body.appendChild(modalRoot);

  modalRoot.querySelectorAll('[data-stay-picker-close]').forEach((el) => {
    el.addEventListener('click', () => closeStayPicker());
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalRoot && !modalRoot.hidden) closeStayPicker();
  });

  return modalRoot;
}

function closeStayPicker() {
  if (!modalRoot) return;
  modalRoot.hidden = true;
  document.body.classList.remove('is-stay-picker-open');
  const body = modalRoot.querySelector('[data-stay-picker-body]');
  if (body) body.innerHTML = '';
  document.querySelectorAll('[data-hero-picker][aria-expanded="true"]').forEach((el) => {
    el.setAttribute('aria-expanded', 'false');
  });
}

/**
 * @param {{
 *   title: string,
 *   minIso?: string,
 *   selectedIso?: string,
 *   onSelect: (iso: string) => void,
 * }} opts
 */
function openDatePicker(opts) {
  const modal = ensureModal();
  const titleEl = modal.querySelector('#stay-picker-title');
  const bodyEl = modal.querySelector('[data-stay-picker-body]');
  const footEl = modal.querySelector('[data-stay-picker-foot]');
  if (!titleEl || !bodyEl || !footEl) return;

  titleEl.textContent = opts.title;
  footEl.hidden = true;
  bodyEl.innerHTML = `
    <div class="stay-picker-calendar" data-stay-picker-calendar>
      <div class="stay-picker-calendar__bar">
        <button type="button" class="stay-picker-calendar__shift" data-cal-prev aria-label="Previous month">
          <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
        </button>
        <span class="stay-picker-calendar__month" data-cal-month></span>
        <button type="button" class="stay-picker-calendar__shift" data-cal-next aria-label="Next month">
          <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
      </div>
      <ul class="stay-picker-calendar__weekdays" aria-hidden="true">
        <li>Mon</li><li>Tue</li><li>Wed</li><li>Thu</li><li>Fri</li><li>Sat</li><li>Sun</li>
      </ul>
      <div class="stay-picker-calendar__grid" data-cal-grid role="grid"></div>
    </div>`;

  const today = new Date();
  const startOfToday = isoFromParts(today.getFullYear(), today.getMonth(), today.getDate());
  const minIso = opts.minIso && opts.minIso > startOfToday ? opts.minIso : startOfToday;
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  if (opts.selectedIso) {
    const [y, m] = opts.selectedIso.split('-').map(Number);
    if (y && m) {
      viewYear = y;
      viewMonth = m - 1;
    }
  }

  const monthLabel = bodyEl.querySelector('[data-cal-month]');
  const grid = bodyEl.querySelector('[data-cal-grid]');
  const prev = bodyEl.querySelector('[data-cal-prev]');
  const next = bodyEl.querySelector('[data-cal-next]');
  if (!monthLabel || !grid || !prev || !next) return;

  const renderMonth = () => {
    monthLabel.textContent = `${MONTH_LABELS[viewMonth]} ${viewYear}`;
    grid.innerHTML = '';
    const first = new Date(viewYear, viewMonth, 1);
    const startOffset = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (let i = 0; i < startOffset; i += 1) {
      const pad = document.createElement('span');
      pad.className = 'stay-picker-calendar__pad';
      pad.setAttribute('aria-hidden', 'true');
      grid.appendChild(pad);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = isoFromParts(viewYear, viewMonth, day);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stay-picker-calendar__day';
      btn.textContent = String(day);
      btn.setAttribute('role', 'gridcell');
      if (iso === opts.selectedIso) btn.classList.add('is-selected');
      if (iso === startOfToday) btn.classList.add('is-today');
      if (iso < minIso) {
        btn.disabled = true;
        btn.classList.add('is-disabled');
      }
      btn.addEventListener('click', () => {
        opts.onSelect(iso);
        closeStayPicker();
      });
      grid.appendChild(btn);
    }
  };

  prev.addEventListener('click', () => {
    viewMonth -= 1;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear -= 1;
    }
    renderMonth();
  });
  next.addEventListener('click', () => {
    viewMonth += 1;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear += 1;
    }
    renderMonth();
  });

  renderMonth();
  modal.hidden = false;
  document.body.classList.add('is-stay-picker-open');
  modal.querySelector('.stay-picker-modal__close')?.focus();
}

/**
 * @param {{ value: number, onApply: (n: number) => void }} opts
 */
function openGuestPicker(opts) {
  const modal = ensureModal();
  const titleEl = modal.querySelector('#stay-picker-title');
  const bodyEl = modal.querySelector('[data-stay-picker-body]');
  const footEl = modal.querySelector('[data-stay-picker-foot]');
  const doneBtn = modal.querySelector('[data-stay-picker-done]');
  if (!titleEl || !bodyEl || !footEl || !doneBtn) return;

  titleEl.textContent = 'Guests';
  footEl.hidden = false;
  let count = Math.min(12, Math.max(1, opts.value || 2));

  const render = () => {
    bodyEl.innerHTML = `
      <div class="stay-picker-guests">
        <p class="stay-picker-guests__label">How many guests?</p>
        <div class="stay-picker-guests__stepper">
          <button type="button" class="stay-picker-guests__btn" data-guest-minus aria-label="Fewer guests"${count <= 1 ? ' disabled' : ''}>
            <i class="fa-solid fa-minus" aria-hidden="true"></i>
          </button>
          <span class="stay-picker-guests__count" aria-live="polite" data-guest-count>${count}</span>
          <button type="button" class="stay-picker-guests__btn" data-guest-plus aria-label="More guests"${count >= 12 ? ' disabled' : ''}>
            <i class="fa-solid fa-plus" aria-hidden="true"></i>
          </button>
        </div>
        <p class="stay-picker-guests__hint">Adults and children staying at the homestay</p>
      </div>`;
  };

  const bind = () => {
    const minus = bodyEl.querySelector('[data-guest-minus]');
    const plus = bodyEl.querySelector('[data-guest-plus]');
    minus?.addEventListener('click', () => {
      if (count <= 1) return;
      count -= 1;
      render();
      bind();
    });
    plus?.addEventListener('click', () => {
      if (count >= 12) return;
      count += 1;
      render();
      bind();
    });
  };

  render();
  bind();

  const apply = () => {
    opts.onApply(count);
    closeStayPicker();
  };
  doneBtn.onclick = apply;

  modal.hidden = false;
  document.body.classList.add('is-stay-picker-open');
  doneBtn.focus();
}

function syncChipDisplay(form, field, text) {
  const display = form.querySelector(`[data-hero-picker-display="${field}"]`);
  if (display instanceof HTMLElement) display.textContent = text;
}

/**
 * @param {HTMLFormElement} form
 */
export function initHeroStaySearchPickers(form) {
  const arrivalInput = form.elements.namedItem('arrival');
  const departureInput = form.elements.namedItem('departure');
  const guestsInput = form.elements.namedItem('guests');
  if (
    !(arrivalInput instanceof HTMLInputElement) ||
    !(departureInput instanceof HTMLInputElement) ||
    !(guestsInput instanceof HTMLInputElement)
  ) {
    return;
  }

  if (!guestsInput.value) guestsInput.value = '2';
  syncChipDisplay(form, 'guests', 'Guests');

  form.querySelectorAll('[data-hero-picker]').forEach((trigger) => {
    if (!(trigger instanceof HTMLButtonElement)) return;
    trigger.addEventListener('click', () => {
      trigger.setAttribute('aria-expanded', 'true');
      const field = trigger.dataset.heroPicker;
      if (field === 'arrival') {
        openDatePicker({
          title: 'Check-in',
          selectedIso: arrivalInput.value || undefined,
          onSelect: (iso) => {
            arrivalInput.value = iso;
            syncChipDisplay(form, 'arrival', formatChipDate(iso) || 'Check-in');
            arrivalInput.dispatchEvent(new Event('input', { bubbles: true }));
            if (departureInput.value && departureInput.value <= iso) {
              departureInput.value = '';
              syncChipDisplay(form, 'departure', 'Check-out');
            }
          },
        });
        return;
      }
      if (field === 'departure') {
        const minIso = arrivalInput.value ? addDaysIso(arrivalInput.value, 1) : undefined;
        openDatePicker({
          title: 'Check-out',
          selectedIso: departureInput.value || undefined,
          minIso,
          onSelect: (iso) => {
            departureInput.value = iso;
            syncChipDisplay(form, 'departure', formatChipDate(iso) || 'Check-out');
            departureInput.dispatchEvent(new Event('input', { bubbles: true }));
          },
        });
        return;
      }
      if (field === 'guests') {
        openGuestPicker({
          value: Number(guestsInput.value) || 2,
          onApply: (n) => {
            guestsInput.value = String(n);
            syncChipDisplay(form, 'guests', n === 1 ? '1 guest' : `${n} guests`);
            guestsInput.dispatchEvent(new Event('input', { bubbles: true }));
          },
        });
      }
    });
  });
}