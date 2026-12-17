// CafeSites shared behaviour: mobile menu, scroll reveal, contact form.
(() => {
  // mobile menu
  const burger = document.querySelector('.burger'), nav = document.querySelector('.top nav');
  if (burger) burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  // reveal on scroll, staggered among siblings
  const items = document.querySelectorAll('.rv');
  items.forEach(el => el.style.setProperty('--d', Math.min([...el.parentNode.children].indexOf(el), 4) * .09 + 's'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12 });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // contact form: no backend yet, so it opens the visitor's email app with the message filled in
  const form = document.querySelector('#enquiry');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), needs = d.getAll('need').join(', ') || 'not specified';
    const body = [
      `Name: ${d.get('name')}`, `Café: ${d.get('cafe')}`, `City: ${d.get('city') || '-'}`,
      `Current website: ${d.get('site') || 'none'}`, `Looking for: ${needs}`, '', d.get('message') || ''
    ].join('\n');
    location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent('Website enquiry: ' + d.get('cafe'))}&body=${encodeURIComponent(body)}`;
  });
})();
