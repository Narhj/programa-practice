// ══════════════════════════════════════
//  BOTÓN: VOLVER ARRIBA
// ══════════════════════════════════════
const btnTop = document.getElementById('btn-top');

window.addEventListener('scroll', () => {
  btnTop.style.display = window.scrollY > 400 ? 'flex' : 'none';
});

btnTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ══════════════════════════════════════
//  SELECTOR DE TEMAS
// ══════════════════════════════════════
const temas = ['dark', 'light', 'pastel'];
const btnTemas = {
  dark:   document.getElementById('btn-dark'),
  light:  document.getElementById('btn-light'),
  pastel: document.getElementById('btn-pastel'),
};

// Cargar tema guardado (o usar oscuro por defecto)
const temaGuardado = localStorage.getItem('tema') || 'dark';
aplicarTema(temaGuardado);

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-theme', tema);
  localStorage.setItem('tema', tema);

  // Marcar botón activo
  Object.keys(btnTemas).forEach(t => {
    btnTemas[t].classList.toggle('active-theme', t === tema);
  });
}

Object.keys(btnTemas).forEach(t => {
  btnTemas[t].addEventListener('click', () => aplicarTema(t));
});

// ══════════════════════════════════════
//  CARRUSELES
// ══════════════════════════════════════
document.querySelectorAll('.carousel').forEach(carousel => {
  const track   = carousel.querySelector('.carousel-track');
  const slides  = carousel.querySelectorAll('.carousel-slide');
  const counter = carousel.querySelector('.carousel-counter');
  const total   = slides.length;
  let current   = 0;

  function goTo(index) {
    // Rango circular
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    if (counter) counter.textContent = `${current + 1} / ${total}`;
  }

  carousel.querySelectorAll('.carousel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      goTo(current + parseInt(btn.dataset.dir));
    });
  });

  // Inicializar contador
  goTo(0);
});

// ══════════════════════════════════════
//  RESALTAR ÍTEM ACTIVO EN EL ÍNDICE
// ══════════════════════════════════════
const secciones = document.querySelectorAll('.step-section');
const navLinks  = document.querySelectorAll('.nav-section a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.style.borderColor = '');
      const id = entry.target.id;
      const activeLink = document.querySelector(`.nav-section a[href="#${id}"]`);
      if (activeLink) activeLink.style.borderColor = 'var(--blue)';
    }
  });
}, { threshold: 0.35 });

secciones.forEach(sec => observer.observe(sec));
