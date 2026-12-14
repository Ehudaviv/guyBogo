(() => {
  const WHATSAPP_NUMBER = '972529593293';
  const cardsData = [
    {
      img: 'images/guyh.jpeg',
      title: 'גיא בוגוסלבסקי, 26',
      loc: 'פרדס חנה • 1.80 • עיניים כחולות',
      caption: 'דירה משלו, אוטו משלו, עבודה מסווגת (מרוויח יפה), והאלוף המכהן של אתגר פסגת הפחד ב-BBB.',
      tags: ['דירה משלו', 'אוהב כלבים', 'עבודה מסווגת']
    },
    {
      img: 'images/guy8.jpeg',
      title: 'המושב ליד הנהג פנוי',
      loc: 'אוטו משלו • עיניים כחולות • חגור',
      caption: 'POV: הוא אוסף אותך מפרדס חנה ואפילו זכר להביא מטען לאייפון.',
      tags: ['אוטו משלו', 'עיניים כחולות', 'נהג מהיר']
    },
    {
      img: 'images/guy9.jpeg',
      imgPos: '22% center',
      title: 'טיסה סודית לבוקרשט',
      loc: 'בוקרשט • יצירת קשרים בינלאומיים',
      caption: 'טס לבד לבוקרשט לבילוי סודי, ואיכשהו סיים את הערב עם חבורה של סינים שהפכו לחברים הכי טובים שלו.',
      tags: ['ספונטני', 'כישורים חברתיים', 'בילוי סודי']
    },
    {
      img: 'images/guy4.jpeg',
      title: 'נסיך דיסני',
      loc: 'בשביל • לוחש לחיות בר',
      caption: 'אם הוא עוצר באמצע טיול כדי להרים לצב רנדומלי, תדמייני איך הוא יתייחס אלייך.',
      tags: ['אוהב חיות', 'טיולים', 'דגל ירוק']
    },
    {
      img: 'images/guy7.jpeg',
      title: 'מתלבש יפה בצורה מסוכנת',
      loc: 'חומר לחתונה',
      caption: 'חולצה לבנה מגוהצת, פייד חד, ומוכן לכבוש את ההורים שלך עוד לפני המנה העיקרית.',
      tags: ['חומר לבעל', 'טוב עם ילדים', 'נאמן']
    },
    {
      img: 'images/guy5.jpeg',
      title: 'סיבולת של חצי מרתון',
      loc: 'מצב שטח • 21.1 ק"מ',
      caption: 'סיים חצי מרתון ואוהב הליכות ארוכות על החוף. מצויד בשני מקלות הליכה לכל תרחיש.',
      tags: ['חצי מרתון', 'הליכות בים', 'בכושר']
    },
    {
      img: 'images/guy3.jpeg',
      title: 'מנכ"ל המרפסת',
      loc: 'דירה משלו • שעת זהב',
      caption: 'רק גבר, נוף ואירוח מרפסת ברמה הגבוהה ביותר. שכר דירה? משולם. וייב? מושלם.',
      tags: ['דירה משלו', 'וייב רגוע', 'מארח']
    },
    {
      img: 'images/guy1.jpeg',
      title: 'איש המסתורין הבינלאומי',
      loc: 'אנרגיה של עבודה מסווגת',
      caption: 'לא יכול לספר במה הוא עובד, אבל יודע להרכיב תרבוש ב-100% ביטחון עצמי.',
      tags: ['מסווג', 'מרוויח יפה', 'מצחיק']
    },
    {
      img: 'images/guy2.jpeg',
      imgPos: 'center 72%',
      title: 'מבצע לילי מיוחד',
      loc: 'משקפי מהירות מופעלים',
      caption: 'המבט שלו כשמישהו אומר "אין מצב שתסיים את פסגת הפחד ב-BBB לבד".',
      tags: ['אלוף BBB', 'בלי פחד', 'אייקון']
    },
    {
      img: 'images/guy6.jpeg',
      title: 'קומה של אחרי המבורגר',
      loc: 'האלוף המכהן של BBB',
      caption: 'תיעוד אותנטי 14 דקות אחרי שניצח את פסגת הפחד ב-BBB. עדיין חמוד, אפס חרטות.',
      tags: ['פודי', 'מלך השנ"צ', 'אמיתי']
    },
    {
      img: 'images/friendly2.jpeg',
      title: 'בחור טוב באישור חברים',
      loc: 'התנדב עם ילדים • אוהב כלבים',
      caption: 'באמת מקשיב, אוהב את המדינה ואת החברים שלו, ומביא אנרגיה של גולדן רטריבר לכל דייט.',
      tags: ['דגל ירוק', 'חצי מרתון', 'נאמן']
    },
    {
      img: 'images/warrior2.jpg',
      title: 'רגוע תחת לחץ',
      loc: 'בנוי אחרת • 21.1 ק"מ',
      caption: 'בין אם זה חצי מרתון או אתגר המבורגר חריף, הוא לא מוותר.',
      tags: ['אלוף BBB', 'בכושר', 'אמין']
    },
    {
      img: 'images/partying.jpg',
      title: 'מסמר הערב',
      loc: 'אוכל טוב והליכות בים',
      caption: 'מכיר את המסעדות הכי טובות, אוהב הליכות בים, ולא יבקש ממך להחזיר לו על חנייה.',
      tags: ['פודי', 'הליכות בים', 'כיף']
    }
  ];

  let currentIndex = 0;
  const deck = document.getElementById('swipe-deck');
  const emptyState = document.getElementById('deck-empty');
  const counter = document.getElementById('card-counter');
  const matchModalEl = document.getElementById('matchModal');
  const matchModal = new bootstrap.Modal(matchModalEl);
  const msgTextarea = document.getElementById('whatsapp-message');
  const waLink = document.getElementById('whatsapp-send-link');

  function updateWaLink() {
    const params = new URLSearchParams({
      phone: WHATSAPP_NUMBER,
      text: msgTextarea.value.trim()
    });
    waLink.href = `https://api.whatsapp.com/send?${params.toString()}`;
  }

  function openMatchModal(prefill) {
    if (prefill) {
      msgTextarea.value = prefill;
      document.querySelectorAll('.icebreaker-option').forEach(b => b.classList.remove('active'));
    } else if (!msgTextarea.value.trim()) {
      const activeBtn = document.querySelector('.icebreaker-option.active');
      msgTextarea.value = activeBtn ? activeBtn.dataset.msg : 'היי גיא! ראיתי את האתר שלך והייתי חייבת להגיד שלום 👋';
    }
    updateWaLink();
    launchConfetti();
    matchModal.show();
  }

  function launchConfetti() {
    const colors = ['#fd267a', '#ff6036', '#ffb800', '#22c55e', '#1ea1f2'];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.5}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 3100);
    }
  }

  function renderDeck() {
    deck.querySelectorAll('.swipe-card').forEach(el => el.remove());
    if (currentIndex >= cardsData.length) {
      emptyState.style.display = 'flex';
      counter.textContent = `${cardsData.length} / ${cardsData.length}`;
      return;
    }
    emptyState.style.display = 'none';
    counter.textContent = `${currentIndex + 1} / ${cardsData.length}`;

    for (let i = cardsData.length - 1; i >= currentIndex; i--) {
      const item = cardsData[i];
      const card = document.createElement('div');
      card.className = 'swipe-card';
      const offset = i - currentIndex;
      card.style.transform = `scale(${1 - offset * 0.03}) translateY(${offset * 10}px)`;
      card.style.zIndex = cardsData.length - i;

      card.innerHTML = `
        <div class="swipe-stamp stamp-like">לייק ♥</div>
        <div class="swipe-stamp stamp-nope">נקסט ✕</div>
        <div class="swipe-stamp stamp-super">סופר לייק ★</div>
        <img src="${item.img}" alt="${item.title}" style="object-position: ${item.imgPos || 'center 20%'};">
        <div class="swipe-card-scrim">
          <div class="d-flex flex-wrap gap-1 mb-2">
            ${item.tags.map(t => `<span class="swipe-tag">${t}</span>`).join('')}
          </div>
          <h3 class="fw-bold mb-1 text-white">${item.title}</h3>
          <div class="small fw-semibold mb-2" style="color: #fde68a;">
            <i class="bi bi-geo-alt-fill ms-1"></i>${item.loc}
          </div>
          <p class="small mb-0 text-light opacity-75">${item.caption}</p>
        </div>
      `;

      if (i === currentIndex) {
        attachDrag(card);
      }
      deck.appendChild(card);
    }
  }

  function swipeTop(direction) {
    const topCard = deck.querySelector('.swipe-card:last-of-type');
    if (!topCard) return;

    const likeStamp = topCard.querySelector('.stamp-like');
    const nopeStamp = topCard.querySelector('.stamp-nope');
    const superStamp = topCard.querySelector('.stamp-super');

    if (direction === 'right') {
      likeStamp.style.opacity = 1;
      topCard.style.transform = 'translateX(420px) rotate(22deg)';
      topCard.style.opacity = '0';
      setTimeout(() => openMatchModal(), 220);
    } else if (direction === 'super') {
      superStamp.style.opacity = 1;
      topCard.style.transform = 'translateY(-420px) scale(1.05)';
      topCard.style.opacity = '0';
      setTimeout(() => openMatchModal('סופר לייק! ★ טוב גיא, 1.80 ואלוף פסגת הפחד ב-BBB? מתי אוכלים? 🍔'), 220);
    } else {
      nopeStamp.style.opacity = 1;
      topCard.style.transform = 'translateX(-420px) rotate(-22deg)';
      topCard.style.opacity = '0';
    }

    setTimeout(() => {
      currentIndex++;
      renderDeck();
    }, 280);
  }

  function attachDrag(card) {
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let dragging = false;
    let axisLocked = null;

    const likeStamp = card.querySelector('.stamp-like');
    const nopeStamp = card.querySelector('.stamp-nope');

    const onStart = (x, y) => {
      dragging = true;
      startX = x;
      startY = y;
      deltaX = 0;
      axisLocked = null;
      card.classList.add('dragging');
    };

    const onMove = (x, y, e) => {
      if (!dragging) return;
      const dx = x - startX;
      const dy = y - startY;
      if (!axisLocked && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        axisLocked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
      if (axisLocked === 'y') return;
      if (axisLocked === 'x' && e && e.cancelable) e.preventDefault();

      deltaX = dx;
      card.style.transform = `translateX(${deltaX}px) rotate(${deltaX * 0.06}deg)`;
      likeStamp.style.opacity = deltaX > 20 ? Math.min(deltaX / 110, 1) : 0;
      nopeStamp.style.opacity = deltaX < -20 ? Math.min(-deltaX / 110, 1) : 0;
    };

    const onEnd = () => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove('dragging');
      if (axisLocked !== 'y' && deltaX > 85) {
        swipeTop('right');
      } else if (axisLocked !== 'y' && deltaX < -85) {
        swipeTop('left');
      } else {
        card.style.transform = '';
        likeStamp.style.opacity = 0;
        nopeStamp.style.opacity = 0;
      }
    };

    card.addEventListener('mousedown', (e) => onStart(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onEnd);

    card.addEventListener('touchstart', (e) => onStart(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    card.addEventListener('touchmove', (e) => onMove(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
    card.addEventListener('touchend', onEnd);
  }

  document.getElementById('btn-nope').addEventListener('click', () => swipeTop('left'));
  document.getElementById('btn-like').addEventListener('click', () => swipeTop('right'));
  document.getElementById('btn-super').addEventListener('click', () => swipeTop('super'));
  document.getElementById('reset-deck-btn').addEventListener('click', () => {
    currentIndex = 0;
    renderDeck();
  });

  document.querySelectorAll('[data-open-match]').forEach(btn => {
    btn.addEventListener('click', () => openMatchModal(btn.dataset.openMatch));
  });

  document.querySelectorAll('.icebreaker-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.icebreaker-option').forEach(b => b.classList.remove('active'));
      opt.classList.add('active');
      msgTextarea.value = opt.dataset.msg;
      updateWaLink();
    });
  });

  msgTextarea.addEventListener('input', updateWaLink);

  document.getElementById('copy-number-btn').addEventListener('click', async function () {
    try {
      await navigator.clipboard.writeText('052-9593293');
      this.innerHTML = '<i class="bi bi-check2 ms-2 text-success"></i>המספר הועתק: 052-9593293!';
      setTimeout(() => {
        this.innerHTML = '<i class="bi bi-clipboard ms-2"></i>העתקת מספר: 052-9593293';
      }, 2200);
    } catch {
      this.textContent = 'מספר: 052-9593293';
    }
  });

  document.querySelectorAll('.tap-btn').forEach(btn => {
    const key = `bogobam_tap_${btn.dataset.tap}`;
    const countEl = btn.querySelector('.tap-count');
    const baseCount = parseInt(countEl.textContent, 10);
    if (localStorage.getItem(key) === '1') {
      btn.classList.add('tapped');
      countEl.textContent = baseCount + 1;
    }
    btn.addEventListener('click', () => {
      const active = btn.classList.toggle('tapped');
      localStorage.setItem(key, active ? '1' : '0');
      countEl.textContent = active ? baseCount + 1 : baseCount;
    });
  });

  renderDeck();
})();
