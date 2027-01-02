// Shared workshop chrome and gallery, used only by project pages.
// Also used by the app privacy notices and terms pages, styled by legal.css.
const projectRoot = new URL('./', document.currentScript.src);
const projectLocale = window.ZandaulionLocales.find(locale => locale.lang === document.documentElement.lang) || window.ZandaulionLocales[0];
const projectHome = new URL(projectLocale.path ? `${projectLocale.path}/index.html` : 'index.html?lang=en-US', projectRoot).href;
const projectCopy = projectLocale.ui;
const projectLogo = size => new URL(`assets/brand/lion-light-v2-${size}.png`, projectRoot).href;
const safeText = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const actionLabel = (text, description) => {
  const visible = text.replace(/[←→×]/g, '').trim();
  return description.toLowerCase().includes(visible.toLowerCase()) ? description : `${visible} — ${description}`;
};
class WorkshopHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<a class="skip-link" href="#main">${safeText(projectLocale.skip)}</a>
      <header class="site-header wrap">
        <a class="brand" href="${projectHome}" aria-label="${safeText(projectLocale.home)}"><img src="${projectLogo(52)}" srcset="${projectLogo(52)} 52w, ${projectLogo(104)} 104w, ${projectLogo(156)} 156w" sizes="(max-width: 700px) 38px, 52px" alt="" width="43" height="43">Zandaulion<span aria-hidden="true" style="color:var(--orange)">.</span></a>
        <nav aria-label="${safeText(projectLocale.nav)}"><a href="${projectHome}#collection">${safeText(projectLocale.collection)}</a><a href="${projectHome}#about">${safeText(projectLocale.about)}</a><a class="nav-contact" href="mailto:zandaulion@gmail.com">${safeText(projectLocale.hello)} ↗</a></nav>
        <button class="theme-toggle" type="button" aria-pressed="false" aria-label="${safeText(projectLocale.theme_toggle)}" title="${safeText(projectLocale.theme_toggle)}" hidden><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg></button>
      </header>`;
    window.ZandaulionTheme?.wire();
  }
}
customElements.define('portfolio-header', WorkshopHeader);

class WorkshopFooter extends HTMLElement {
  connectedCallback() {
    // A project page may pass its own app's legal links as static child markup.
    const appLegal = this.querySelector('.app-legal')?.outerHTML || '';
    this.innerHTML = `<footer class="footer wrap">
      <div class="footer-main"><p>© ${new Date().getFullYear()} Zandaulion · <a href="${projectHome}#collection">${safeText(projectCopy.explore)} ↗</a></p>${appLegal}</div>
      <a href="https://ko-fi.com/P7K6214YH8" target="_blank" rel="noopener noreferrer">${safeText(projectLocale.coffee)} ↗</a>
      <details><summary>${safeText(projectLocale.privacy)}</summary><p class="legal-group">${safeText(projectLocale.privacy_group)}</p><div class="privacy-links">
        <a href="${new URL('plate-privacy.html', projectRoot).href}" hreflang="en-US">${safeText(projectLocale.formerly)}</a><a href="${new URL('bitey-privacy.html', projectRoot).href}" hreflang="en-US">Bitey</a><a href="${new URL('bpdigitizer-privacy.html', projectRoot).href}" hreflang="en-US">BP Digitizer</a><a href="${new URL('palebluedot-privacy.html', projectRoot).href}" hreflang="en-US">Pale Blue Dot</a><a href="${new URL('gravitywarp-privacy.html', projectRoot).href}" hreflang="en-US">Gravity Warp</a><a href="${new URL('gravitygarden-privacy.html', projectRoot).href}" hreflang="en-US">Gravity Garden</a><a href="${new URL('orbitpuzzles-privacy.html', projectRoot).href}" hreflang="en-US">OrbitPuzzles</a><a href="${new URL('gravitytdg-privacy.html', projectRoot).href}" hreflang="en-US">GravityTDG</a><a href="${new URL('omaha-privacy.html', projectRoot).href}" hreflang="en-US">Pocket Omaha</a><a href="${new URL('miscare-privacy.html', projectRoot).href}" hreflang="en-US">Mișcare</a>
      </div><p class="legal-group">${safeText(projectLocale.terms_group)}</p><div class="privacy-links"><a href="${new URL('bitey-terms.html', projectRoot).href}" hreflang="en-US">Bitey</a><a href="${new URL('palebluedot-terms.html', projectRoot).href}" hreflang="en-US">Pale Blue Dot</a><a href="${new URL('gravitywarp-terms.html', projectRoot).href}" hreflang="en-US">Gravity Warp</a><a href="${new URL('gravitygarden-terms.html', projectRoot).href}" hreflang="en-US">Gravity Garden</a><a href="${new URL('gravitytdg-terms.html', projectRoot).href}" hreflang="en-US">GravityTDG</a><a href="${new URL('omaha-terms.html', projectRoot).href}" hreflang="en-US">Pocket Omaha</a><a href="${new URL('miscare-terms.html', projectRoot).href}" hreflang="en-US">Mișcare</a>
      </div></details></footer>`;
  }
}
customElements.define('portfolio-footer', WorkshopFooter);

// A small floating coffee sticker, so support is easy to find on every page.
if (!document.querySelector('.coffee-float')) {
  document.body.insertAdjacentHTML('beforeend', `<a class="coffee-float" href="https://ko-fi.com/P7K6214YH8" target="_blank" rel="noopener noreferrer"><span class="coffee-cup" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="steam s1" d="M15 12c-2-2.5 2-4 0-7"/><path class="steam s2" d="M21 12c-2-2.5 2-4 0-7"/><path d="M9 17h20v7a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z"/><path d="M29 19h2.5a3.5 3.5 0 0 1 0 7H28"/><path d="M7 35h24"/></svg></span><span class="coffee-label">${safeText(projectLocale.coffee)} ↗</span></a>`);
}

const gallery = [...document.querySelectorAll('.gallery-img')];
if (gallery.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-dialog';
  dialog.setAttribute('aria-label', projectCopy.viewer);
  dialog.innerHTML = `<div class="gallery-toolbar"><p class="gallery-count" role="status" aria-live="polite"></p><button type="button" class="gallery-close" aria-label="${safeText(actionLabel(projectCopy.close, projectCopy.closeLabel))}">${safeText(projectCopy.close)}</button></div>
    <figure><img alt=""><figcaption></figcaption></figure>
    <div class="gallery-navigation"><button type="button" class="gallery-previous" aria-label="${safeText(actionLabel(projectCopy.previous, projectCopy.previousLabel))}">${safeText(projectCopy.previous)}</button><button type="button" class="gallery-next" aria-label="${safeText(actionLabel(projectCopy.next, projectCopy.nextLabel))}">${safeText(projectCopy.next)}</button></div>`;
  document.body.append(dialog);
  const fullImage = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const counter = dialog.querySelector('.gallery-count');
  let current = 0;
  let previousOverflow = '';
  const show = index => {
    current = (index + gallery.length) % gallery.length;
    fullImage.src = gallery[current].src;
    fullImage.alt = gallery[current].alt;
    caption.textContent = gallery[current].alt;
    counter.textContent = projectCopy.count.replace('{n}', new Intl.NumberFormat(projectLocale.lang).format(current + 1)).replace('{total}', new Intl.NumberFormat(projectLocale.lang).format(gallery.length));
  };
  gallery.forEach((img, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-open';
    button.setAttribute('aria-label', `${projectCopy.enlarge}: ${img.alt || `${projectCopy.image} ${index + 1}`}`);
    img.before(button);
    button.append(img);
    button.addEventListener('click', () => {
      show(index);
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
    });
  });
  dialog.querySelector('.gallery-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.gallery-previous').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.gallery-next').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('close', () => { document.body.style.overflow = previousOverflow; });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  let touchStart;
  fullImage.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
  fullImage.addEventListener('touchend', event => {
    if (touchStart === undefined) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 50) show(current + (distance < 0 ? 1 : -1));
    touchStart = undefined;
  }, { passive: true });
  dialog.querySelector('.gallery-navigation').hidden = gallery.length < 2;
}

// Every page gets the shared theme script, including pages that do not list it.
if (!window.ZandaulionTheme && !document.querySelector('script[src*="theme.js"]')) {
  const themeScript = document.createElement('script');
  themeScript.src = new URL('theme.js?v=1', projectRoot).href;
  document.head.append(themeScript);
}
