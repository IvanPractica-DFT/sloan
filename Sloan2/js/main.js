
document.addEventListener('DOMContentLoaded', () => {
  const slides  = Array.from(document.querySelectorAll('.carrusel-imagenes .carrusel-img'));
  const botones = Array.from(document.querySelectorAll('.carrusel-botones .carrusel-btn'));
  const prev    = document.querySelector('.carrusel-flecha--prev');
  const next    = document.querySelector('.carrusel-flecha--next');

  if (!slides.length) return; 

  let current = slides.findIndex(s => s.classList.contains('is-activa'));
  if (current < 0) current = 0;

  function activar(i) {
    const n = slides.length;
    current = ((i % n) + n) % n;

    slides.forEach(s => s.classList.remove('is-activa'));
    botones.forEach(b => b.classList.remove('is-activo'));

    slides[current].classList.add('is-activa');
    if (botones[current]) botones[current].classList.add('is-activo');
  }

  activar(current); 

  // --- clicks en botones USO 1–4
  botones.forEach((btn, idx) => {
    btn.addEventListener('click', (e) => {
      if (btn.tagName === 'A') e.preventDefault();
      activar(idx);
    });
  });

  // --- flechas
  prev?.addEventListener('click', () => activar(current - 1));
  next?.addEventListener('click', () => activar(current + 1));

  // control con teclado izquierda/derecha cuando el carrusel tiene foco
  document.querySelector('.carrusel-imagenes')?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); activar(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); activar(current + 1); }
  });
});

// === MENÚ MÓVIL ===
const controlador   = document.querySelector('#controlador');
const abrir         = document.querySelector('#abrir');
const cerrar        = document.querySelector('#cerrar');
const contenedorNav = document.querySelector('#contenedor');

function abrirMenu() {
  controlador.classList.add('visible');
  contenedorNav.classList.add('menu-abierto');
}

function cerrarMenu() {
  controlador.classList.remove('visible');
  contenedorNav.classList.remove('menu-abierto');
}

abrir.addEventListener('click', abrirMenu);
cerrar.addEventListener('click', cerrarMenu);

controlador.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', cerrarMenu);
});
// Cerrar al hacer clic fuera del menú
document.addEventListener('click', (e) => {
  // Si el menú NO está visible, no hacemos nada
  if (!controlador.classList.contains('visible')) return;

  const clicDentroMenu = controlador.contains(e.target);
  const clicEnBotonAbrir = abrir.contains(e.target);

  if (!clicDentroMenu && !clicEnBotonAbrir) {
    cerrarMenu();
  }
});
