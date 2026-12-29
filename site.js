// Switches the schematic between "all ages together" and "adjusted for age".
{
  const fig = document.querySelector('.study');
  if (fig) {
    const buttons = [...fig.querySelectorAll('button')];
    buttons.forEach(b => b.addEventListener('click', () => {
      fig.dataset.view = b.dataset.to;
      buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
    }));
  }
}

// Opens links that have data-pages (essay, slides, poster) as pictures in the page.
// Without this script the same links open the PDF.
if (window.HTMLDialogElement) {
  const ko = document.documentElement.lang === 'ko';
  const box = document.createElement('dialog');
  box.innerHTML = '<div class="bar"><b></b><span class="hint">' + (ko ? '지면을 누르면 확대됩니다' : 'Select a page to enlarge it') + '</span><a>PDF</a><button type="button">' + (ko ? '닫기' : 'Close') + '</button></div><div class="sheet" tabindex="0"></div>';
  document.body.append(box);
  const sheet = box.querySelector('.sheet');
  document.querySelectorAll('a[data-pages]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    box.setAttribute('aria-label', a.dataset.title);
    box.querySelector('b').textContent = a.dataset.title;
    box.querySelector('a').href = a.href;
    sheet.className = 'sheet' + ('spread' in a.dataset ? ' spread' : '');
    sheet.replaceChildren(...a.dataset.pages.split(' ').map((src, i) => {
      const img = new Image();
      img.src = src;
      img.alt = a.dataset.title + (ko ? ', ' + (i + 1) + '쪽' : ', page ' + (i + 1));
      return img;
    }));
    box.showModal();
    document.documentElement.style.overflow = 'hidden';
    sheet.scrollTo(0, 0);
  }));
  sheet.addEventListener('click', e => {
    if (e.target.tagName !== 'IMG') return;
    const r = e.target.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    sheet.classList.toggle('big');
    const n = e.target.getBoundingClientRect(), s = sheet.getBoundingClientRect();
    sheet.scrollBy(n.left + n.width * x - s.left - s.width / 2, n.top + n.height * y - s.top - s.height / 2);
  });
  box.querySelector('button').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
}
