/* =====================================================
   Адвент-календарь любви
   - Карточки генерируются из GIFTS (gifts.js)
   - Розовые SVG-замки и иконки
   - Универсальная модалка без бага скролла
   - Календарь вертикальный
   ===================================================== */

const DAYS = Object.keys(GIFTS).map(Number).sort((a, b) => a - b);
const calendarEl = document.getElementById('calendar');

/* =====================================================
   SVG-иконки (розовые)
   ===================================================== */
const ICONS = {
    lock: `
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="10" width="16" height="11" rx="3"
                  fill="currentColor" opacity="0.95"/>
            <path d="M8 10V7a4 4 0 1 1 8 0v3"
                  stroke="currentColor" stroke-width="2.4"
                  stroke-linecap="round" fill="none"/>
            <circle cx="12" cy="15.5" r="1.4" fill="#fff"/>
        </svg>
    `,
    image: `
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="4" width="18" height="16" rx="3"
                  stroke="currentColor" stroke-width="2" fill="none"/>
            <circle cx="9" cy="10" r="1.8" fill="currentColor"/>
            <path d="M4 18l5-5 4 4 3-3 4 4"
                  stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </svg>
    `,
    app: `
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="2.5" width="12" height="19" rx="3"
                  stroke="currentColor" stroke-width="2" fill="none"/>
            <path d="M10 18.5h4" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round"/>
            <path d="M12 6.5l.7 1.7 1.8.2-1.4 1.2.4 1.8L12 10.5 10.5 11.4l.4-1.8L9.5 8.4l1.8-.2L12 6.5z"
                  fill="currentColor"/>
        </svg>
    `,
    text: `
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="5" width="18" height="14" rx="3"
                  stroke="currentColor" stroke-width="2" fill="none"/>
            <path d="M4 7l8 6 8-6"
                  stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </svg>
    `,
    video: `
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="5" width="13" height="14" rx="3"
                  stroke="currentColor" stroke-width="2" fill="none"/>
            <path d="M16 10l4-2.5v9L16 14v-4z" fill="currentColor"/>
            <path d="M9 9.5v5l4-2.5-4-2.5z" fill="currentColor"/>
        </svg>
    `,
    link: `
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.5 1.5"
                  stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" fill="none"/>
            <path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.5-1.5"
                  stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" fill="none"/>
        </svg>
    `,
    heart: `
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor"
                  d="M12 21s-1-.7-2.7-1.9C3.9 15.6 1 12.8 1 8.9 1 6 3.2 4 5.8 4c1.6 0 3 .8 4.2 2.1C11.2 4.8 12.6 4 14.2 4 16.8 4 19 6 19 8.9c0 3.9-2.9 6.7-8.3 10.2C13 20.3 12 21 12 21z"
                  transform="translate(2 0)"/>
        </svg>
    `
};

/* =====================================================
   Фоновые сердечки
   ===================================================== */
(function generateHearts() {
    const container = document.getElementById('heartsBg');
    if (!container) return;

    const colors = ['#ff4f8b', '#ff79a8', '#e91e63', '#ffb3d1', '#ff9ec4'];
    const count = 18;

    for (let i = 0; i < count; i++) {
        const wrap = document.createElement('div');
        wrap.className = 'bg-heart';

        const size = 24 + Math.random() * 46;
        wrap.style.width = size + 'px';
        wrap.style.height = size + 'px';
        wrap.style.left = Math.random() * 100 + '%';
        wrap.style.animationDuration = (10 + Math.random() * 14) + 's';
        wrap.style.animationDelay = (Math.random() * 16) + 's';

        const color = colors[Math.floor(Math.random() * colors.length)];

        wrap.innerHTML = `
            <svg viewBox="0 0 32 29" xmlns="http://www.w3.org/2000/svg">
                <path fill="${color}"
                    d="M16 29s-1.2-.8-3.4-2.4C5.2 20.9 0 16.1 0 10.3 0 5 4.2 1 9.2 1c2.6 0 5 1.2 6.8 3.2C17.8 2.2 20.2 1 22.8 1 27.8 1 32 5 32 10.3c0 5.8-5.2 10.6-12.6 16.3C17.2 28.2 16 29 16 29z"/>
            </svg>
        `;
        container.appendChild(wrap);
    }
})();

/* =====================================================
   Даты
   ===================================================== */
function getUnlockDate(day) {
    const year = new Date().getFullYear();
    return new Date(Date.UTC(year, 11, day, 1, 0, 0) - 3 * 60 * 60 * 1000);
}
function isDayAvailable(day) {
    if (TEST_MODE) return true;
    return Date.now() >= getUnlockDate(day).getTime();
}
function splitRemaining(ms) {
    if (ms < 0) ms = 0;
    const s = Math.floor(ms / 1000);
    return {
        days: Math.floor(s / 86400),
        hours: Math.floor((s % 86400) / 3600),
        minutes: Math.floor((s % 3600) / 60),
        seconds: s % 60
    };
}
const pad = n => String(n).padStart(2, '0');

/* =====================================================
   Главный таймер (без лейбла)
   ===================================================== */
const tDays = document.getElementById('tDays');
const tHours = document.getElementById('tHours');
const tMinutes = document.getElementById('tMinutes');
const tSeconds = document.getElementById('tSeconds');

function updateMainTimer() {
    if (TEST_MODE) {
        tDays.textContent = tHours.textContent = tMinutes.textContent = tSeconds.textContent = '00';
        return;
    }

    const now = Date.now();
    let next = null;
    for (const d of DAYS) {
        if (now < getUnlockDate(d).getTime()) { next = d; break; }
    }
    if (next === null) {
        tDays.textContent = tHours.textContent = tMinutes.textContent = tSeconds.textContent = '00';
        return;
    }
    const r = splitRemaining(getUnlockDate(next).getTime() - now);
    tDays.textContent = pad(r.days);
    tHours.textContent = pad(r.hours);
    tMinutes.textContent = pad(r.minutes);
    tSeconds.textContent = pad(r.seconds);
}
updateMainTimer();
setInterval(updateMainTimer, 1000);

/* =====================================================
   Иконка по типу подарка
   ===================================================== */
function iconForType(type) {
    switch (type) {
        case 'image': return ICONS.image;
        case 'app':   return ICONS.app;
        case 'text':  return ICONS.text;
        case 'video': return ICONS.video;
        case 'link':  return ICONS.link;
        default:      return ICONS.heart;
    }
}

/* =====================================================
   Генерация карточек
   ===================================================== */
function heartSVG(id, back) {
    const gradId = `heart${back ? 'Back' : 'Front'}${id}`;
    const startColor = back ? '#ff8fb8' : '#ffffff';
    const endColor   = back ? '#e91e63' : '#ffe4ef';
    return `
        <svg viewBox="0 0 200 180" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${startColor}"/>
                    <stop offset="100%" stop-color="${endColor}"/>
                </linearGradient>
            </defs>
            <path class="heart-path" fill="url(#${gradId})"
                d="M100 175 C 20 120, 0 70, 0 45 C 0 15, 25 0, 50 0 C 70 0, 90 12, 100 30 C 110 12, 130 0, 150 0 C 175 0, 200 15, 200 45 C 200 70, 180 120, 100 175 Z"/>
        </svg>
    `;
}

function buildCard(day, gift) {
    const card = document.createElement('div');
    card.className = 'day-card';
    card.dataset.day = day;

    const actionHTML =
        (gift.type === 'app' || gift.type === 'video')
            ? `<a href="${gift.href}" ${gift.type === 'app' ? 'download' : 'target="_blank" rel="noopener"'} class="gift-btn">${gift.type === 'app' ? 'Скачать' : 'Смотреть'}</a>`
            : `<button class="gift-btn" data-open="${day}">Открыть</button>`;

    card.innerHTML = `
        <div class="card-inner">
            <div class="card-face card-front">
                <div class="heart-shape">
                    <div class="heart-bg">${heartSVG(day, false)}</div>
                    <div class="heart-content">
                        <span class="day-number">${day}</span>
                        <span class="day-label">декабря</span>
                        <span class="lock-icon">${ICONS.lock}</span>
                    </div>
                </div>
            </div>
            <div class="card-face card-back">
                <div class="heart-shape">
                    <div class="heart-bg">${heartSVG(day, true)}</div>
                    <div class="heart-content">
                        <div class="gift-icon">${iconForType(gift.type)}</div>
                        <h3 class="gift-title">${gift.title}</h3>
                        <p class="gift-desc">${gift.desc}</p>
                        ${actionHTML}
                    </div>
                </div>
            </div>
        </div>
    `;

    if (!isDayAvailable(day)) card.classList.add('locked');

    card.addEventListener('click', (e) => {
        if (card.classList.contains('locked')) return;
        if (e.target.closest('.gift-btn')) return;
        card.classList.toggle('opened');
    });

    return card;
}

DAYS.forEach(d => calendarEl.appendChild(buildCard(d, GIFTS[d])));

/* =====================================================
   Модальное окно (универсальное)
   ===================================================== */
const modalOverlay = document.getElementById('giftModal');
const modalBody    = modalOverlay.querySelector('.modal-body');
const modalHeart   = document.getElementById('modalHeart');
const modalTitle   = document.getElementById('modalTitle');
const modalMedia   = document.getElementById('modalMedia');
const modalImage   = document.getElementById('modalImage');
const modalText    = document.getElementById('modalText');
const modalLink    = document.getElementById('modalLink');

function resetModal() {
    modalHeart.innerHTML = ICONS.heart;
    modalTitle.textContent = '';
    modalMedia.hidden = true;
    modalImage.src = '';
    modalText.hidden = true;
    modalText.textContent = '';
    modalLink.hidden = true;
    modalLink.textContent = '';
    modalLink.removeAttribute('href');
    modalBody.scrollTop = 0;
}

function openGiftModal(day) {
    const gift = GIFTS[day];
    if (!gift) return;

    resetModal();
    modalHeart.innerHTML = iconForType(gift.type);
    modalTitle.textContent = gift.title;

    if (gift.type === 'image') {
        modalImage.src = gift.src;
        modalImage.alt = gift.title;
        modalMedia.hidden = false;
    } else if (gift.type === 'text') {
        modalText.textContent = gift.text;
        modalText.hidden = false;
    } else if (gift.type === 'link') {
        modalLink.href = gift.href;
        modalLink.textContent = gift.button || 'Открыть ссылку';
        modalLink.hidden = false;
    }

    modalOverlay.classList.add('active');
    void modalBody.offsetHeight;
}

function closeGiftModal() {
    modalOverlay.classList.remove('active');
}

calendarEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open]');
    if (!btn) return;
    e.stopPropagation();
    openGiftModal(parseInt(btn.dataset.open, 10));
});

modalOverlay.querySelectorAll('[data-close]').forEach(b => {
    b.addEventListener('click', closeGiftModal);
});
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeGiftModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeGiftModal();
    }
});

/* Снятие блокировки по времени */
setInterval(() => {
    if (TEST_MODE) return;
    document.querySelectorAll('.day-card.locked').forEach(card => {
        const d = parseInt(card.dataset.day, 10);
        if (isDayAvailable(d)) card.classList.remove('locked');
    });
}, 5000);