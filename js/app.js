(() => {
  const WHATSAPP_NUMBER = '972529593293';
  const cardsData = [
    {
      img: 'images/guyh.jpeg',
      title: 'Guy Bogoslavsky, 26',
      loc: 'Pardes Hanna • 1.80m • Blue Eyes',
      caption: 'Own apartment, own car, confidential job (makes bank), and reigning BBB Mount of Fear champion.',
      tags: ['Own Place', 'Good with Dogs', 'Confidential Job']
    },
    {
      img: 'images/guy8.jpeg',
      title: 'Passenger Seat Open',
      loc: 'Own Car • Blue Eyes • Seatbelt On',
      caption: 'POV: He is picking you up from Pardes Hanna and actually remembers to bring a charger.',
      tags: ['Own Car', 'Blue Eyes', 'Safe Driver']
    },
    {
      img: 'images/guy9.jpeg',
      imgPos: '22% center',
      title: 'Solo Bucharest Mission',
      loc: 'Bucharest • International Diplomacy',
      caption: 'Flew to Bucharest solo for a secret night out and somehow befriended a whole squad of Chinese guys.',
      tags: ['Spontaneous', 'Zero Awkwardness', 'Secret Ops']
    },
    {
      img: 'images/guy4.jpeg',
      title: 'Disney Prince Energy',
      loc: 'On the Trail • Wildlife Whisperer',
      caption: 'If he stops mid-hike to hype up a random tortoise, imagine how well he treats his girlfriend.',
      tags: ['Good with Animals', 'Outdoorsy', 'Green Flag']
    },
    {
      img: 'images/guy7.jpeg',
      title: 'Cleans Up Dangerously Well',
      loc: 'Wedding Guest Material',
      caption: 'Crisp white shirt, sharp fade, and ready to charm your entire family by the appetizer course.',
      tags: ['Husband Material', 'Good with Kids', 'Loyal']
    },
    {
      img: 'images/guy5.jpeg',
      title: 'Half-Marathon Stamina',
      loc: 'Golan / Trail Mode • 21.1 km',
      caption: 'Conquered a half marathon AND long walks on the beach. Dual-wielding trekking poles just in case.',
      tags: ['Half Marathoner', 'Beach Walks', 'Fit']
    },
    {
      img: 'images/guy3.jpeg',
      title: 'Balcony CEO',
      loc: 'Own Apartment • Golden Hour',
      caption: 'Just a man, a skyline view, and elite balcony hospitality. Rent? Paid. Vibes? Immaculate.',
      tags: ['Own Apartment', 'Chill Vibes', 'Host']
    },
    {
      img: 'images/guy1.jpeg',
      title: 'International Man of Mystery',
      loc: 'Confidential Job Energy',
      caption: 'Cannot tell you what he does for a living, but he can wear a fez with 100% confidence.',
      tags: ['Confidential', 'Makes Bank', 'Funny']
    },
    {
      img: 'images/guy2.jpeg',
      imgPos: 'center 72%',
      title: 'Tactical Night Ops',
      loc: 'Speed Shades Activated',
      caption: 'When someone says "bet you cannot finish the BBB Mount of Fear burger in one sitting."',
      tags: ['BBB Champion', 'Fearless', 'Icon']
    },
    {
      img: 'images/guy6.jpeg',
      title: 'Post-Burger Food Coma',
      loc: 'Reigning BBB Champion',
      caption: 'Actual footage 14 minutes after defeating the BBB Mount of Fear. Still cute, zero regrets.',
      tags: ['Foodie', 'Nap King', 'Real']
    },
    {
      img: 'images/friendly2.jpeg',
      title: 'Certified Good Guy',
      loc: 'Volunteered with Kids • Dog Lover',
      caption: 'Actually listens, loves his friends and country, and brings golden-retriever energy to every date.',
      tags: ['Green Flag', 'Half Marathoner', 'Loyal']
    },
    {
      img: 'images/warrior2.jpg',
      title: 'Calm Under Pressure',
      loc: 'Built Different • 21.1 km Finisher',
      caption: 'Whether it is a half marathon or a spicy burger challenge, he does not quit.',
      tags: ['BBB Champion', 'Fit', 'Reliable']
    },
    {
      img: 'images/partying.jpg',
      title: 'Life of the Party',
      loc: 'Good Food & Beach Walks',
      caption: 'Knows the best food spots, loves long walks on the beach, and never makes you split a ₪12 coffee.',
      tags: ['Foodie', 'Beach Walks', 'Fun']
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
      msgTextarea.value = activeBtn ? activeBtn.dataset.msg : 'Hey Guy! Saw your BogoBam profile 👋';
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
        <div class="swipe-stamp stamp-like">LIKE</div>
        <div class="swipe-stamp stamp-nope">NOPE</div>
        <div class="swipe-stamp stamp-super">SUPER LIKE</div>
        <img src="${item.img}" alt="${item.title}" style="object-position: ${item.imgPos || 'center 20%'};">
        <div class="swipe-card-scrim">
          <div class="d-flex flex-wrap gap-1 mb-2">
            ${item.tags.map(t => `<span class="swipe-tag">${t}</span>`).join('')}
          </div>
          <h3 class="fw-bold mb-1 text-white">${item.title}</h3>
          <div class="small fw-semibold mb-2" style="color: #fde68a;">
            <i class="bi bi-geo-alt-fill me-1"></i>${item.loc}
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
      setTimeout(() => openMatchModal("SUPER LIKE! ★ Okay Guy, 1.80m + BBB Mount of Fear champ? Let's get food!"), 220);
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
      this.innerHTML = '<i class="bi bi-check2 me-2 text-success"></i>Copied 052-9593293!';
      setTimeout(() => {
        this.innerHTML = '<i class="bi bi-clipboard me-2"></i>Copy Number: 052-9593293';
      }, 2200);
    } catch {
      this.textContent = 'Number: 052-9593293';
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
