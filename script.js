// D'Altura Eventos — interacciones del sitio
document.addEventListener('DOMContentLoaded', () => {

  // Año en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Nav: fondo sólido al hacer scroll
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Nav: menú móvil
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));

  // Formulario de reserva -> arma un mensaje y abre WhatsApp
  const form = document.getElementById('bookingForm');
  const WHATSAPP_NUMBER = '50375786508'; // cambia este número si es distinto para D'Altura

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nombre = data.get('nombre') || '';
    const tipo = data.get('tipo') || '';
    const fecha = data.get('fecha') || 'por confirmar';
    const invitados = data.get('invitados') || 'por confirmar';
    const mensaje = data.get('mensaje') || '';

    const texto =
      `Hola, soy ${nombre}.\n` +
      `Quiero cotizar un evento en D'Altura Eventos.\n` +
      `Tipo de evento: ${tipo}\n` +
      `Fecha tentativa: ${fecha}\n` +
      `N.° de invitados: ${invitados}\n` +
      (mensaje ? `Detalles: ${mensaje}` : '');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener');
  });
});
