/* ==========================================================================
   CONFIGURAÇÃO CENTRAL DA BARBEARIA BUÜRTS
   Edite facilmente WhatsApp, Instagram, horários, barbeiros e preços abaixo.
   ========================================================================== */
const CONFIG_BARBEARIA = {
  nome: 'Barbearia Buürts',
  // Formato internacional sem espaços ou símbolos: 55 + DDD (31) + número
  whatsapp: '5531999999999',
  instagramUrl: 'https://www.instagram.com/barbeariabuurts',
  endereco: 'Rua Walter Guimarães Figueiredo, 231 – Buritis, Belo Horizonte – MG',
  horarios: [
    { dia: 'Segunda a Sexta', horario: '09h00 às 20h00', fechado: false },
    { dia: 'Sábado', horario: '09h00 às 18h00', fechado: false },
    { dia: 'Domingo', horario: 'Fechado', fechado: true }
  ],
  barbeiros: [
    'Qualquer profissional disponível',
    'Equipe Buürts — Especialista em Corte',
    'Equipe Buürts — Especialista em Barba & Navalha'
  ],
  // Preços e durações facilmente editáveis abaixo
  servicos: [
    {
      id: 'corte-classico',
      nome: 'Corte Masculino',
      categoria: 'cortes',
      categoriaLabel: 'Cortes',
      preco: 55, // <-- Edite o valor aqui
      duracaoMin: 40,
      descricao: 'Corte clássico, social ou degradê (fade) com consultoria de visagismo, lavagem e finalização.',
      destaque: true
    },
    {
      id: 'corte-tesoura',
      nome: 'Corte na Tesoura',
      categoria: 'cortes',
      categoriaLabel: 'Cortes',
      preco: 65, // <-- Edite o valor aqui
      duracaoMin: 45,
      descricao: 'Modelagem artesanal feita integralmente na tesoura para caimento natural e textura refinada.',
      destaque: false
    },
    {
      id: 'barba-toalha-quente',
      nome: 'Barba na Toalha Quente',
      categoria: 'barba',
      categoriaLabel: 'Barba & Acabamento',
      preco: 45, // <-- Edite o valor aqui
      duracaoMin: 30,
      descricao: 'Ritual completo com toalha quente, óleo pré-barba, alinhamento preciso na navalha e bálsamo pós-barba.',
      destaque: true
    },
    {
      id: 'acabamento-pezinho',
      nome: 'Acabamento & Pezinho',
      categoria: 'barba',
      categoriaLabel: 'Barba & Acabamento',
      preco: 25, // <-- Edite o valor aqui
      duracaoMin: 15,
      descricao: 'Manutenção rápida dos contornos na navalha e máquina para manter o visual alinhado entre cortes.',
      destaque: false
    },
    {
      id: 'combo-buurts',
      nome: 'Combo Corte + Barba',
      categoria: 'combos',
      categoriaLabel: 'Combos & Tratamentos',
      preco: 90, // <-- Edite o valor aqui
      duracaoMin: 70,
      descricao: 'Nossa experiência assinatura: corte personalizado aliado ao ritual completo da barba na toalha quente.',
      destaque: true
    },
    {
      id: 'combo-sobrancelha-hidratacao',
      nome: 'Combo Completo + Sobrancelha',
      categoria: 'combos',
      categoriaLabel: 'Combos & Tratamentos',
      preco: 105, // <-- Edite o valor aqui
      duracaoMin: 80,
      descricao: 'Corte masculino, barba na toalha quente, design de sobrancelha na navalha e hidratação capilar.',
      destaque: false
    }
  ],
  avaliacoes: [
    {
      autor: 'Rafael Mendes',
      iniciais: 'RM',
      tag: 'Cliente no Buritis',
      texto: 'Atendimento impecável do início ao fim. O corte ficou exatamente como eu queria e a pontualidade faz toda diferença na rotina.'
    },
    {
      autor: 'Lucas Vasconcelos',
      iniciais: 'LV',
      tag: 'Corte + Barba',
      texto: 'Sem dúvida a melhor barbearia do Buritis. Ambiente muito agradável, climatizado e o ritual da barba na toalha quente é sensacional.'
    },
    {
      autor: 'Thiago Oliveira',
      iniciais: 'TO',
      tag: 'Avaliação Google 5★',
      texto: 'Profissionais extremamente técnicos e atenciosos. Não é aquele corte apressado: eles realmente analisam o caimento do cabelo.'
    },
    {
      autor: 'Gustavo Henrique',
      iniciais: 'GH',
      tag: 'Cliente frequente',
      texto: 'Frequento há meses e o padrão nunca cai. Lugar limpo, organizado, ótimo papo e acabamento na navalha impecável. Nota 5 merecida.'
    },
    {
      autor: 'Marcelo Rezende',
      iniciais: 'MR',
      tag: 'Buritis, BH',
      texto: 'Fácil de agendar, zero atraso e cuidado extremo nos detalhes. Saí com a barba e o corte muito bem alinhados. Recomendo de olhos fechados.'
    }
  ]
};

/* ==========================================================================
   ESTADO DA APLICAÇÃO
   ========================================================================== */
const state = {
  activeFilter: 'todos',
  selectedServiceIds: new Set(['combo-buurts']),
  currentReviewIndex: 0,
  lightboxIndex: 0,
  galleryItems: []
};

/* ==========================================================================
   UTILITÁRIOS
   ========================================================================== */
const formatBRL = (value) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  }).format(value);

const buildWhatsAppLink = (message) =>
  `https://wa.me/${CONFIG_BARBEARIA.whatsapp}?text=${encodeURIComponent(message)}`;

/* ==========================================================================
   INICIALIZAÇÃO
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initStaticBindings();
  initNavbar();
  renderServices();
  renderBookingControls();
  initBookingForm();
  initGalleryLightbox();
  initReviewsCarousel();
  initScrollReveal();
  initCounters();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/* 1. Preloader Suave */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const finishLoading = () => {
    document.body.classList.add('page-ready');
    if (preloader) {
      preloader.classList.add('hidden');
      setTimeout(() => preloader.remove(), 600);
    }
  };

  if (document.readyState === 'complete') {
    setTimeout(finishLoading, 380);
  } else {
    window.addEventListener('load', () => setTimeout(finishLoading, 380), { once: true });
    // Fallback de segurança caso algum recurso externo demore
    setTimeout(finishLoading, 1800);
  }
}

/* 2. Dados Dinâmicos de Contato & Horários */
function initStaticBindings() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const addressEl = document.getElementById('addressText');
  if (addressEl) addressEl.textContent = CONFIG_BARBEARIA.endereco;

  const hoursList = document.getElementById('hoursList');
  if (hoursList) {
    hoursList.innerHTML = CONFIG_BARBEARIA.horarios
      .map(
        (item) => `
        <li>
          <span>${item.dia}</span>
          <strong class="${item.fechado ? 'closed-label' : ''}">${item.horario}</strong>
        </li>`
      )
      .join('');
  }

  const instagramBtn = document.getElementById('locationInstagramBtn');
  if (instagramBtn) {
    instagramBtn.href = CONFIG_BARBEARIA.instagramUrl;
  }

  const floatingWhatsapp = document.getElementById('floatingWhatsapp');
  if (floatingWhatsapp) {
    floatingWhatsapp.href = buildWhatsAppLink(
      `Olá, ${CONFIG_BARBEARIA.nome}! Gostaria de consultar horários disponíveis para agendamento.`
    );
  }
}

/* 3. Navbar Inteligente + Menu Mobile */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Destaque do link ativo
    let currentSectionId = '';
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        currentSectionId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', target === currentSectionId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggleMenu = (forceState) => {
    const isOpen = typeof forceState === 'boolean' ? forceState : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', isOpen);
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  };

  menuToggle?.addEventListener('click', () => toggleMenu());
  mobileLinks.forEach((link) => link.addEventListener('click', () => toggleMenu(false)));
}

/* 4. Serviços & Filtros */
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  if (!grid) return;

  const filtered =
    state.activeFilter === 'todos'
      ? CONFIG_BARBEARIA.servicos
      : CONFIG_BARBEARIA.servicos.filter((s) => s.categoria === state.activeFilter);

  grid.innerHTML = filtered
    .map((service) => {
      const isSelected = state.selectedServiceIds.has(service.id);
      return `
        <article class="service-card ${service.destaque ? 'is-featured' : ''}">
          <div>
            <div class="service-top">
              <div>
                <span class="service-category-tag">${service.categoriaLabel}</span>
                <h3 class="service-name">${service.nome}</h3>
              </div>
              <span class="service-price">${formatBRL(service.preco)}</span>
            </div>
            <p class="service-desc">${service.descricao}</p>
          </div>
          <div class="service-footer">
            <span class="service-duration">
              <i data-lucide="clock" aria-hidden="true"></i>
              <span>${service.duracaoMin} min</span>
            </span>
            <button
              type="button"
              class="service-book-btn ${isSelected ? 'selected' : ''}"
              data-select-service="${service.id}"
            >
              <span>${isSelected ? 'Selecionado ✓' : 'Agendar'}</span>
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Botões de selecionar serviço direto do card
  grid.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.selectService;
      if (!state.selectedServiceIds.has(id)) {
        state.selectedServiceIds.add(id);
      }
      renderServices();
      renderServiceChips();
      updateBookingSummary();

      const bookingEl = document.getElementById('agendamento');
      bookingEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Vincula filtros uma única vez
  if (!grid.dataset.filtersBound) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.activeFilter = btn.dataset.filter;
        renderServices();
      });
    });
    grid.dataset.filtersBound = 'true';
  }
}

/* 5. Widget Interativo "Agende em 30 Segundos" */
function renderBookingControls() {
  const barberSelect = document.getElementById('bookingBarber');
  if (barberSelect) {
    barberSelect.innerHTML = CONFIG_BARBEARIA.barbeiros
      .map((barber) => `<option value="${barber}">${barber}</option>`)
      .join('');
  }

  renderServiceChips();
  updateBookingSummary();
}

function renderServiceChips() {
  const chipsContainer = document.getElementById('bookingServicesChips');
  if (!chipsContainer) return;

  chipsContainer.innerHTML = CONFIG_BARBEARIA.servicos
    .map((service) => {
      const selected = state.selectedServiceIds.has(service.id);
      return `
        <button
          type="button"
          class="service-chip ${selected ? 'selected' : ''}"
          data-chip-id="${service.id}"
          aria-pressed="${selected}"
        >
          <span>${service.nome}</span>
          <span class="service-chip-price">${formatBRL(service.preco)}</span>
        </button>
      `;
    })
    .join('');

  chipsContainer.querySelectorAll('[data-chip-id]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const id = chip.dataset.chipId;
      if (state.selectedServiceIds.has(id)) {
        state.selectedServiceIds.delete(id);
      } else {
        state.selectedServiceIds.add(id);
      }
      renderServiceChips();
      renderServices();
      updateBookingSummary();
      const feedback = document.getElementById('bookingFeedback');
      if (feedback) {
        feedback.textContent = '';
        feedback.classList.remove('success');
      }
    });
  });
}

function updateBookingSummary() {
  const summaryCount = document.getElementById('summaryCount');
  const summaryList = document.getElementById('summaryList');
  const summaryDuration = document.getElementById('summaryDuration');
  const summaryTotal = document.getElementById('summaryTotal');

  const selected = CONFIG_BARBEARIA.servicos.filter((s) => state.selectedServiceIds.has(s.id));

  if (summaryCount) {
    summaryCount.textContent = `${selected.length} ${selected.length === 1 ? 'selecionado' : 'selecionados'}`;
  }

  if (summaryList) {
    if (selected.length === 0) {
      summaryList.innerHTML = '<li class="summary-empty">Nenhum serviço selecionado ainda.</li>';
    } else {
      summaryList.innerHTML = selected
        .map((s) => `<li><span>${s.nome}</span><strong>${formatBRL(s.preco)}</strong></li>`)
        .join('');
    }
  }

  const totalMin = selected.reduce((acc, item) => acc + item.duracaoMin, 0);
  const totalPrice = selected.reduce((acc, item) => acc + item.preco, 0);

  if (summaryDuration) summaryDuration.textContent = `${totalMin} min`;
  if (summaryTotal) summaryTotal.textContent = formatBRL(totalPrice);
}

function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const feedback = document.getElementById('bookingFeedback');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    feedback.textContent = '';
    feedback.classList.remove('success');

    const selected = CONFIG_BARBEARIA.servicos.filter((s) => state.selectedServiceIds.has(s.id));
    const nameInput = document.getElementById('bookingName');
    const clientName = nameInput.value.trim();
    const barber = document.getElementById('bookingBarber').value;
    const day = document.getElementById('bookingDay').value;
    const shift = form.querySelector('input[name="turno"]:checked')?.value || 'Manhã';

    if (selected.length === 0) {
      feedback.textContent = 'Selecione pelo menos um serviço para continuar.';
      return;
    }

    if (!clientName) {
      feedback.textContent = 'Por favor, informe seu nome para personalizarmos o atendimento.';
      nameInput.focus();
      return;
    }

    const serviceNames = selected.map((s) => `• ${s.nome} (${formatBRL(s.preco)})`).join('\n');
    const totalPrice = selected.reduce((acc, item) => acc + item.preco, 0);
    const totalMin = selected.reduce((acc, item) => acc + item.duracaoMin, 0);

    const message = [
      `Olá, *${CONFIG_BARBEARIA.nome}*! Gostaria de agendar um horário:`,
      '',
      `*Cliente:* ${clientName}`,
      `*Serviço(s):*\n${serviceNames}`,
      `*Profissional:* ${barber}`,
      `*Preferência:* ${day} — ${shift}`,
      `*Estimativa:* ${formatBRL(totalPrice)} (~${totalMin} min)`,
      '',
      'Poderia confirmar a disponibilidade?'
    ].join('\n');

    feedback.textContent = 'Abrindo seu agendamento no WhatsApp...';
    feedback.classList.add('success');

    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
  });
}

/* 6. Galeria Lightbox Modal */
function initGalleryLightbox() {
  const items = Array.from(document.querySelectorAll('.bento-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  if (!lightbox || items.length === 0) return;

  state.galleryItems = items.map((item) => {
    const img = item.querySelector('img');
    const title = item.querySelector('.bento-caption strong')?.textContent || img.alt;
    return { src: img.src, alt: img.alt, caption: title };
  });

  const renderLightbox = () => {
    const current = state.galleryItems[state.lightboxIndex];
    lightboxImg.src = current.src;
    lightboxImg.alt = current.alt;
    lightboxCaption.textContent = current.caption;
  };

  const openLightbox = (index) => {
    state.lightboxIndex = index;
    renderLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  const stepLightbox = (delta) => {
    const len = state.galleryItems.length;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    renderLightbox();
  };

  items.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => stepLightbox(-1));
  nextBtn?.addEventListener('click', () => stepLightbox(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

/* 7. Carrossel de Avaliações 5,0 ★ */
function initReviewsCarousel() {
  const track = document.getElementById('reviewsTrack');
  const dotsContainer = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('prevReview');
  const nextBtn = document.getElementById('nextReview');

  if (!track || !dotsContainer) return;

  track.innerHTML = CONFIG_BARBEARIA.avaliacoes
    .map(
      (review) => `
      <div class="review-slide">
        <article class="review-card">
          <div>
            <div class="review-top">
              <span class="review-stars" aria-label="5 estrelas">★★★★★</span>
              <span class="review-source">Google</span>
            </div>
            <p class="review-text">"${review.texto}"</p>
          </div>
          <div class="review-author">
            <span class="review-avatar" aria-hidden="true">${review.iniciais}</span>
            <div>
              <strong>${review.autor}</strong>
              <span>${review.tag}</span>
            </div>
          </div>
        </article>
      </div>`
    )
    .join('');

  const getSlidesPerView = () => {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  const getMaxIndex = () => Math.max(0, CONFIG_BARBEARIA.avaliacoes.length - getSlidesPerView());

  const renderDots = () => {
    const pages = getMaxIndex() + 1;
    dotsContainer.innerHTML = Array.from({ length: pages })
      .map(
        (_, i) =>
          `<button type="button" class="carousel-dot ${i === state.currentReviewIndex ? 'active' : ''}" data-dot="${i}" aria-label="Ir para avaliação ${i + 1}"></button>`
      )
      .join('');

    dotsContainer.querySelectorAll('.carousel-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        state.currentReviewIndex = Number(dot.dataset.dot);
        updateCarousel();
      });
    });
  };

  const updateCarousel = () => {
    const maxIndex = getMaxIndex();
    if (state.currentReviewIndex > maxIndex) state.currentReviewIndex = 0;
    if (state.currentReviewIndex < 0) state.currentReviewIndex = maxIndex;

    const slideWidthPercent = 100 / getSlidesPerView();
    track.style.transform = `translateX(-${state.currentReviewIndex * slideWidthPercent}%)`;

    dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === state.currentReviewIndex);
    });
  };

  prevBtn?.addEventListener('click', () => {
    state.currentReviewIndex -= 1;
    updateCarousel();
  });

  nextBtn?.addEventListener('click', () => {
    state.currentReviewIndex += 1;
    updateCarousel();
  });

  window.addEventListener('resize', () => {
    renderDots();
    updateCarousel();
  });

  // Autoplay suave pausável no hover
  let autoplay = setInterval(() => {
    state.currentReviewIndex += 1;
    updateCarousel();
  }, 5500);

  const wrapper = track.closest('.carousel-wrapper');
  wrapper?.addEventListener('mouseenter', () => clearInterval(autoplay));
  wrapper?.addEventListener('mouseleave', () => {
    autoplay = setInterval(() => {
      state.currentReviewIndex += 1;
      updateCarousel();
    }, 5500);
  });

  renderDots();
  updateCarousel();
}

/* 8. Scroll Reveal (Intersection Observer API) */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* 9. Contadores Animados */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (counters.length === 0) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = decimals > 0 ? target.toFixed(decimals) : Math.round(target).toString();
      }
    };

    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((counter) => observer.observe(counter));
}
