(() => {
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  // Footer date/year
  const now = new Date();
  const dateEl = $('#footer-date');
  const yearEl = $('#footer-year');
  if (dateEl) {
    const fmt = new Intl.DateTimeFormat('uk-UA', { year:'numeric', month:'long', day:'numeric' });
    dateEl.textContent = fmt.format(now);
  }
  if (yearEl) yearEl.textContent = String(now.getFullYear());

  // DOM manipulation: style .js-tour-card
  $$('.js-tour-card').forEach(card => {
    card.style.outline = '1px solid rgba(26,188,156,.22)';
  });


  // Accordion
  const moreBtn = $('[data-action="toggle-more"]');
  const morePanel = $('#more-text');
  if (moreBtn && morePanel) {
    moreBtn.addEventListener('click', () => {
      const isOpen = !morePanel.hidden;
      morePanel.hidden = isOpen;
      moreBtn.setAttribute('aria-expanded', String(!isOpen));
      moreBtn.textContent = isOpen ? 'Показати більше' : 'Приховати';
    });
  }

  // Theme toggle + localStorage
  const themeBtn = $('[data-action="toggle-theme"]');
  const applyTheme = (mode) => {
    document.body.classList.toggle('dark-theme', mode === 'dark');
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(mode === 'dark'));
  };
  const savedTheme = localStorage.getItem('tm_theme');
  if (savedTheme) applyTheme(savedTheme);
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-theme');
      localStorage.setItem('tm_theme', isDark ? 'dark' : 'light');
      themeBtn.setAttribute('aria-pressed', String(isDark));
    });
  }

  // Nav hover highlight via JS classes
  $$('.nav-list a').forEach(a => {
    a.addEventListener('mouseenter', () => a.classList.add('is-hover'));
    a.addEventListener('mouseleave', () => a.classList.remove('is-hover'));
    a.addEventListener('focus', () => a.classList.add('is-hover'));
    a.addEventListener('blur', () => a.classList.remove('is-hover'));
  });

  // Keyboard ArrowUp/ArrowDown font size
  let fontScale = Number(localStorage.getItem('tm_fontScale') || '1');
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const setScale = (s) => {
    fontScale = clamp(s, 0.9, 1.25);
    document.documentElement.style.fontSize = (16 * fontScale) + 'px';
    localStorage.setItem('tm_fontScale', String(fontScale));
  };
  setScale(fontScale);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') setScale(fontScale + 0.05);
    if (e.key === 'ArrowDown') setScale(fontScale - 0.05);
  });

  // Burger menu
  const nav = $('.site-nav');
  const toggle = $('.nav-toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Book button demo
  $$('[data-action="book"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const hint = $('#booking-hint');
      if (hint) hint.hidden = false;
      btn.disabled = true;
      btn.textContent = 'Заявку надіслано';
    });
  });

  // Form submit + validation
  const form = $('.contact-form');
  if (form) {
    const output = $('#form-output');

    const showError = (name, msg) => {
      const field = form.querySelector(`[name="${name}"]`);
      const err = form.querySelector(`[data-error-for="${name}"]`);
      if (field) field.classList.add('is-invalid');
      if (err) err.textContent = msg || '';
    };

    const clearError = (name) => {
      const field = form.querySelector(`[name="${name}"]`);
      const err = form.querySelector(`[data-error-for="${name}"]`);
      if (field) field.classList.remove('is-invalid');
      if (err) err.textContent = '';
    };

    const validate = () => {
  const name = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const message = form.querySelector('[name="message"]').value.trim();

  let ok = true;

  if (name.length < 3) {
    showError('name', "Ім'я має містити мінімум 3 символи.");
    ok = false;
  } else {
    clearError('name');
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (!emailOk) {
    showError('email', "Вкажіть коректний email.");
    ok = false;
  } else {
    clearError('email');
  }

  if (message.length < 5) {
    showError('message', "Повідомлення має містити мінімум 5 символів.");
    ok = false;
  } else {
    clearError('message');
  }

  return { ok, data: { name, email, message } };
};


    form.addEventListener('input', (e) => {
      const n = e.target && e.target.name;
      if (n) clearError(n);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const { ok, data } = validate();
      console.log('Form data:', data);

      if (!ok) {
        if (output) output.textContent = 'Будь ласка, виправте помилки у формі та спробуйте ще раз.';
        return;
      }

      localStorage.setItem('tm_name', data.name);

      if (output) output.innerHTML = '<div class="form-success">Форма успішно надіслана!</div>';
      form.reset();
    });
  }
})();
