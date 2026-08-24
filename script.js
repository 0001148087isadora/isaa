/* ===================================================
   VELO ENGENHARIA — script.js
=================================================== */

/* ---- HAMBURGER / MOBILE MENU ---- */
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// fechar ao clicar em um link do menu
nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ---- ACTIVE NAV LINK ON SCROLL ---- */
const sections = document.querySelectorAll('main section[id], section[id]');
const navLinks  = document.querySelectorAll('.nav__link');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(sec => observer.observe(sec));

/* ---- UTILITY: VALIDATE EMAIL ---- */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/* ---- UTILITY: SHOW FORM MESSAGE ---- */
function showMessage(el, type, text) {
  el.className = 'form__message ' + type;
  el.textContent = text;
  el.style.display = 'block';
  setTimeout(() => {
    el.style.display = 'none';
    el.textContent = '';
    el.className = 'form__message';
  }, 5000);
}

/* ---- FORMULÁRIO DE AGENDAMENTO ---- */
const agendaForm = document.getElementById('agendaForm');
const agendaMsg  = document.getElementById('agendaMsg');

agendaForm.addEventListener('submit', e => {
  e.preventDefault();

  const nome     = agendaForm.agendaNome.value.trim();
  const email    = agendaForm.agendaEmail.value.trim();
  const telefone = agendaForm.agendaTelefone.value.trim();
  const data     = agendaForm.agendaData.value;

  if (!nome) {
    showMessage(agendaMsg, 'error', 'Por favor, informe seu nome.');
    agendaForm.agendaNome.focus();
    return;
  }
  if (!email || !isValidEmail(email)) {
    showMessage(agendaMsg, 'error', 'Por favor, informe um e-mail válido.');
    agendaForm.agendaEmail.focus();
    return;
  }
  if (!telefone) {
    showMessage(agendaMsg, 'error', 'Por favor, informe seu telefone.');
    agendaForm.agendaTelefone.focus();
    return;
  }
  if (!data) {
    showMessage(agendaMsg, 'error', 'Por favor, selecione uma data.');
    agendaForm.agendaData.focus();
    return;
  }

  showMessage(agendaMsg, 'success', `Agendamento confirmado, ${nome}! Entraremos em contato em breve.`);
  agendaForm.reset();
});

/* ---- FORMULÁRIO DE CONTATO ---- */
const contatoForm     = document.getElementById('contatoForm');
const contatoFeedback = document.getElementById('contatoFeedback');

contatoForm.addEventListener('submit', e => {
  e.preventDefault();

  const nome    = contatoForm.contatoNome.value.trim();
  const email   = contatoForm.contatoEmail.value.trim();
  const assunto = contatoForm.contatoAssunto.value.trim();
  const msg     = contatoForm.contatoMsg.value.trim();

  if (!nome) {
    showMessage(contatoFeedback, 'error', 'Por favor, informe seu nome.');
    return;
  }
  if (!email || !isValidEmail(email)) {
    showMessage(contatoFeedback, 'error', 'Por favor, informe um e-mail válido.');
    return;
  }
  if (!assunto) {
    showMessage(contatoFeedback, 'error', 'Por favor, informe o assunto.');
    return;
  }
  if (!msg) {
    showMessage(contatoFeedback, 'error', 'Por favor, escreva sua mensagem.');
    return;
  }

  showMessage(contatoFeedback, 'success', `Mensagem enviada com sucesso, ${nome}! Retornaremos em breve.`);
  contatoForm.reset();
});

/* ---- FORMULÁRIO DE ORÇAMENTO ---- */
const orcamentoForm = document.getElementById('orcamentoForm');
const orcFeedback   = document.getElementById('orcFeedback');

orcamentoForm.addEventListener('submit', e => {
  e.preventDefault();

  const nome      = orcamentoForm.orcNome.value.trim();
  const telefone  = orcamentoForm.orcTelefone.value.trim();
  const email     = orcamentoForm.orcEmail.value.trim();
  const servico   = orcamentoForm.orcServico.value;
  const descricao = orcamentoForm.orcDescricao.value.trim();

  if (!nome) {
    showMessage(orcFeedback, 'error', 'Por favor, informe seu nome completo.');
    orcamentoForm.orcNome.focus();
    return;
  }
  if (!telefone) {
    showMessage(orcFeedback, 'error', 'Por favor, informe seu telefone.');
    orcamentoForm.orcTelefone.focus();
    return;
  }
  if (!email || !isValidEmail(email)) {
    showMessage(orcFeedback, 'error', 'Por favor, informe um e-mail válido.');
    orcamentoForm.orcEmail.focus();
    return;
  }
  if (!servico) {
    showMessage(orcFeedback, 'error', 'Por favor, selecione o tipo de serviço.');
    orcamentoForm.orcServico.focus();
    return;
  }
  if (!descricao) {
    showMessage(orcFeedback, 'error', 'Por favor, descreva sua necessidade.');
    orcamentoForm.orcDescricao.focus();
    return;
  }

  showMessage(orcFeedback, 'success', `Solicitação enviada com sucesso! Nossa equipe entrará em contato com ${nome} em até 24 horas.`);
  orcamentoForm.reset();
});

/* ---- GALERIA / LIGHTBOX ---- */
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc  = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery__item').forEach(item => {
  item.addEventListener('click', () => {
    const img   = item.querySelector('img');
    const title = item.dataset.title || '';
    const desc  = item.dataset.desc  || '';

    lightboxImg.src        = img.src;
    lightboxImg.alt        = img.alt;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent  = desc;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  });
});

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  lightboxImg.src = '';
}

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
});

/* ---- SMOOTH SCROLL for CTA buttons ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 70; // altura do header fixo
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- HEADER SHADOW ON SCROLL ---- */
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10
    ? '0 4px 24px rgba(0,0,0,0.35)'
    : '0 2px 16px rgba(0,0,0,0.25)';
}, { passive: true });
