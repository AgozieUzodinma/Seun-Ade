// Seun Ade demo: menu, copy button and form placeholders. Nothing here sends or stores data.
{
  document.documentElement.classList.add('js');

  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Links such as contact.html?for=coaching choose the matching enquiry type.
  const pick = value => {
    const select = document.getElementById('ct-type');
    if (select && value && [...select.options].some(o => o.value === value)) select.value = value;
  };
  pick(new URLSearchParams(location.search).get('for'));

  // The form is UI only. Replace this handler when a real form service is connected.
  document.querySelectorAll('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    f.reset();
    f.querySelector('.done').textContent = 'The form works, but this is a demo. Nothing was sent or saved.';
  }));

  // Swap for a link to https://wa.me/<number> when there is a real number.
  document.querySelectorAll('[data-whatsapp]').forEach(b => b.addEventListener('click', () => {
    b.closest('.wa').querySelector('.done').textContent = 'This is a placeholder. A real site would open a WhatsApp chat here.';
  }));

  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const out = b.parentElement.querySelector('.done');
    try {
      await navigator.clipboard.writeText(document.getElementById(b.dataset.copy).textContent.trim());
      out.textContent = 'Copied.';
    } catch {
      out.textContent = 'Copying is blocked here. Select the text to copy it.';
    }
  }));
}
