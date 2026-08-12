
/* ============================================================
   FUSION ELETRÔNICOS — script.js
   ============================================================
   Este arquivo controla:
   1) Links de WhatsApp (geral e por produto)
   2) Filtro de categorias do catálogo
   3) Galeria de fotos dos produtos com mais de 1 imagem
   ============================================================ */

/* ---------- 1) WHATSAPP ----------
   IMPORTANTE: troque abaixo pelo número real da Fusion,
   com DDI + DDD + número, apenas dígitos (sem espaço, traço ou +).
   Exemplo: 55 (Brasil) + 38 (DDD) + número = 5538998424207
*/
const WHATSAPP = '5538998424207';

// Monta o link do WhatsApp com uma mensagem já preenchida
function waLink(message) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

// Botões "gerais" de WhatsApp (header, hero, botão flutuante, rodapé)
document.querySelectorAll('.js-general-wa').forEach((el) => {
  el.href = waLink('Olá! Vim pelo catálogo da Fusion Eletrônicos e gostaria de saber mais sobre os produtos.');
  el.target = '_blank';
  el.rel = 'noopener';
});

// Botão "Consultar no WhatsApp" de cada produto
document.querySelectorAll('.product-cta').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const produto = btn.dataset.product;
    const link = waLink(`Olá! Vim pelo catálogo da Fusion Eletrônicos e tenho interesse em: ${produto}. Pode me passar o valor e a disponibilidade?`);
    window.location.href = link;
  });
});

/* ---------- 2) FILTRO DE CATEGORIAS ----------
   Ao clicar em um filtro, mostra apenas os cards do catálogo
   (.product-card) cujo atributo data-cat bate com o filtro clicado.
   O filtro "Todos" (data-filter="Todos") sempre mostra tudo.
*/
document.querySelectorAll('.filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filtroSelecionado = btn.dataset.filter;
    document.querySelectorAll('.cat-section').forEach((section) => {
      const deveEsconder = filtroSelecionado !== 'Todos' && section.dataset.catSection !== filtroSelecionado;
      section.classList.toggle('hide', deveEsconder);
    });

    // As fileiras que estavam escondidas tinham largura 0; recalcula
    // as setas depois que elas voltam a aparecer na tela.
    if (typeof atualizarTodasAsSetasDeCarrossel === 'function') {
      requestAnimationFrame(atualizarTodasAsSetasDeCarrossel);
    }
  });
});

/* ---------- 3) GALERIA DE FOTOS DOS PRODUTOS ----------
   Alguns produtos (ex: carregadores, microfone) têm várias fotos.
   Essas funções trocam a foto ativa ao clicar nas setas ou nos pontos.
*/
function setGallerySlide(gallery, index) {
  const imgs = [...gallery.querySelectorAll('.gallery-image')];
  const dots = [...gallery.querySelectorAll('.gallery-dot')];
  if (!imgs.length) return;

  // garante que o índice sempre "dá a volta" (não quebra nas pontas)
  index = (index + imgs.length) % imgs.length;
  gallery.dataset.current = index;

  imgs.forEach((img, i) => img.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));

  // Quando as fotos da galeria são de produtos diferentes (ex: películas
  // por modelo de iPhone), cada <img> pode trazer data-name e data-product.
  // Nesse caso, atualiza o título e o botão do WhatsApp junto com a foto.
  const activeImg = imgs[index];
  if (activeImg.dataset.name) {
    const card = gallery.closest('.product-card');
    const title = card?.querySelector('.gallery-title');
    if (title) title.textContent = activeImg.dataset.name;

    const cta = card?.querySelector('.product-cta');
    if (cta && activeImg.dataset.product) cta.dataset.product = activeImg.dataset.product;
  }
}

document.querySelectorAll('.product-gallery').forEach((gallery) => {
  gallery.dataset.current = '0';

  gallery.querySelector('.gallery-prev')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setGallerySlide(gallery, Number(gallery.dataset.current) - 1);
  });

  gallery.querySelector('.gallery-next')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setGallerySlide(gallery, Number(gallery.dataset.current) + 1);
  });

  gallery.querySelectorAll('.gallery-dot').forEach((dot) => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setGallerySlide(gallery, Number(dot.dataset.index));
    });
  });
});


/* ---------- 4) MENU HAMBÚRGUER (CELULAR/TABLET) ----------
   Abre/fecha a lista de links do menu. Fecha automaticamente
   ao clicar em um link ou ao clicar fora do menu.
*/
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  const closeMenu = () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (!navLinks.classList.contains('open')) return;
    if (navLinks.contains(event.target) || navToggle.contains(event.target)) return;
    closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

/* ---------- 5) ANO DO RODAPÉ ----------
   Atualiza automaticamente para o ano atual, sem precisar editar todo ano.
*/
const anoAtual = document.getElementById('anoAtual');
if (anoAtual) {
  anoAtual.textContent = new Date().getFullYear();
}

/* ---------- 6) SWIPE NO CELULAR ---------- */
document.querySelectorAll('.product-gallery').forEach((gallery) => {
  let startX = 0;
  let startY = 0;
  gallery.addEventListener('touchstart', (event) => {
    const touch = event.changedTouches[0];
    startX = touch.clientX;
    startY = touch.clientY;
  }, { passive:true });
  gallery.addEventListener('touchend', (event) => {
    const touch = event.changedTouches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      const current = Number(gallery.dataset.current || 0);
      setGallerySlide(gallery, current + (dx < 0 ? 1 : -1));
    }
  }, { passive:true });
});


/* ---------- 7) MODAL DE PRODUTO ----------
   Abre uma visão ampliada ao clicar em qualquer card do catálogo:
   foto grande (com setas se houver mais de uma foto), categoria,
   descrição e o aviso "Consulte o valor no WhatsApp".
*/
const productModal = document.getElementById('productModal');
const modalImage = document.getElementById('modalImage');
const modalCat = document.getElementById('modalCat');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalCta = document.getElementById('modalCta');
const modalDots = document.getElementById('modalDots');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');

if (productModal && modalImage && modalPrev && modalNext) {
  let modalImages = [];
  let modalIndex = 0;
  let modalDefaults = { cat: '', title: '', desc: '', product: '' };

  function renderModalSlide() {
    const atual = modalImages[modalIndex];
    if (!atual) return;

    modalImage.src = atual.src;
    modalImage.alt = atual.alt || modalDefaults.title;
    modalTitle.textContent = atual.name || modalDefaults.title;
    modalCta.dataset.product = atual.product || modalDefaults.product;

    const multi = modalImages.length > 1;
    modalPrev.style.display = multi ? '' : 'none';
    modalNext.style.display = multi ? '' : 'none';

    modalDots.innerHTML = '';
    modalDots.style.display = multi ? '' : 'none';
    if (multi) {
      modalImages.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'gallery-dot' + (i === modalIndex ? ' active' : '');
        dot.setAttribute('aria-label', `Ver foto ${i + 1}`);
        dot.addEventListener('click', () => { modalIndex = i; renderModalSlide(); });
        modalDots.appendChild(dot);
      });
    }
  }

  function irParaSlideDoModal(novoIndex) {
    if (!modalImages.length) return;
    modalIndex = (novoIndex + modalImages.length) % modalImages.length;
    renderModalSlide();
  }

  modalPrev.addEventListener('click', () => irParaSlideDoModal(modalIndex - 1));
  modalNext.addEventListener('click', () => irParaSlideDoModal(modalIndex + 1));

  // Junta as fotos de um card (e os nomes de cada foto, no caso das
  // películas, onde cada foto é de um modelo de iPhone diferente)
  function coletarFotosDoCard(card) {
    const gallery = card.querySelector('.product-gallery');
    if (gallery) {
      const imgs = [...gallery.querySelectorAll('.gallery-image')];
      return {
        images: imgs.map((img) => ({
          src: img.getAttribute('src'),
          alt: img.getAttribute('alt') || '',
          name: img.dataset.name || null,
          product: img.dataset.product || null,
        })),
        startIndex: Number(gallery.dataset.current || 0),
      };
    }
    const img = card.querySelector('.product-photo img');
    return {
      images: img
        ? [{ src: img.getAttribute('src'), alt: img.getAttribute('alt') || '', name: null, product: null }]
        : [],
      startIndex: 0,
    };
  }

  function abrirModalDoProduto(card) {
    const { images, startIndex } = coletarFotosDoCard(card);
    if (!images.length) return;

    modalDefaults = {
      cat: card.querySelector('.product-cat')?.textContent || '',
      title: card.querySelector('h3')?.textContent || '',
      desc: card.querySelector('.product-body p')?.textContent || '',
      product: card.querySelector('.product-cta')?.dataset.product || '',
    };

    modalCat.textContent = modalDefaults.cat;
    modalDesc.textContent = modalDefaults.desc;
    modalImages = images;
    modalIndex = Math.min(startIndex, images.length - 1);
    renderModalSlide();

    productModal.classList.add('open');
    productModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function fecharModalDoProduto() {
    productModal.classList.remove('open');
    productModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  productModal.querySelectorAll('[data-modal-close]').forEach((el) => {
    el.addEventListener('click', fecharModalDoProduto);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!productModal.classList.contains('open')) return;
    fecharModalDoProduto();
  });

  // Clique em qualquer card do catálogo abre o modal — menos quando o
  // clique foi nas setas/pontos da galeria ou no botão do WhatsApp,
  // que já têm a própria ação deles.
  document.querySelectorAll('.product-card').forEach((card) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');

    card.addEventListener('click', (e) => {
      if (e.target.closest('.gallery-arrow, .gallery-dot, .product-cta')) return;
      abrirModalDoProduto(card);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('.gallery-arrow, .gallery-dot, .product-cta')) return;
      e.preventDefault();
      abrirModalDoProduto(card);
    });
  });

  // Swipe no celular também troca a foto dentro do modal
  let modalTouchX = 0;
  const modalGalleryEl = productModal.querySelector('.product-modal-gallery');
  modalGalleryEl?.addEventListener('touchstart', (event) => {
    modalTouchX = event.changedTouches[0].clientX;
  }, { passive: true });
  modalGalleryEl?.addEventListener('touchend', (event) => {
    const dx = event.changedTouches[0].clientX - modalTouchX;
    if (Math.abs(dx) > 45) irParaSlideDoModal(modalIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

/* ---------- 8) SETAS DO CARROSSEL DE CATEGORIAS ----------
   Cada fileira de categoria (.cat-row) tem uma seta de "próximo" e uma
   de "anterior". Elas ficam escondidas quando não há mais produtos pra
   aquele lado, e aparecem quando dá pra rolar mais.
*/
function atualizarTodasAsSetasDeCarrossel() {
  document.querySelectorAll('.cat-row-wrap').forEach((wrap) => {
    const row = wrap.querySelector('.cat-row');
    const prevBtn = wrap.querySelector('.cat-prev');
    const nextBtn = wrap.querySelector('.cat-next');
    if (!row || !prevBtn || !nextBtn) return;

    const max = row.scrollWidth - row.clientWidth;
    const temOverflow = max > 4;
    prevBtn.classList.toggle('is-hidden', !temOverflow || row.scrollLeft <= 4);
    nextBtn.classList.toggle('is-hidden', !temOverflow || row.scrollLeft >= max - 4);
  });
}

document.querySelectorAll('.cat-row-wrap').forEach((wrap) => {
  const row = wrap.querySelector('.cat-row');
  const prevBtn = wrap.querySelector('.cat-prev');
  const nextBtn = wrap.querySelector('.cat-next');
  if (!row || !prevBtn || !nextBtn) return;

  prevBtn.addEventListener('click', () => {
    row.scrollBy({ left: -row.clientWidth * 0.85, behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    row.scrollBy({ left: row.clientWidth * 0.85, behavior: 'smooth' });
  });

  row.addEventListener('scroll', atualizarTodasAsSetasDeCarrossel, { passive: true });
  window.addEventListener('resize', atualizarTodasAsSetasDeCarrossel);
});

atualizarTodasAsSetasDeCarrossel();
