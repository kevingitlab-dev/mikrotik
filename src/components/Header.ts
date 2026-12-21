import { setLang, getLang, onLangChange, t, type Lang } from '../i18n';
import { icon } from '../icons';
import { NAV } from '../constants';

const logo = `<svg class="h-7 w-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="4" fill="#0F4C81"/><circle cx="9" cy="22" r="2.5" fill="#fff"/><circle cx="16" cy="9" r="2.5" fill="#fff"/><circle cx="23" cy="22" r="2.5" fill="#B45309" stroke="#fff" stroke-width="1"/><path d="M9 22 16 9l7 13M9 22h14" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

function langToggle(idSuffix: string): string {
  const btn = (lang: Lang, label: string, aria: string) =>
    `<button type="button" data-lang="${lang}" lang="${lang}" aria-label="${aria}" class="lang-btn whitespace-nowrap px-3 py-1.5 font-mono text-xs font-medium transition-colors" aria-pressed="false">${label}</button>`;
  return `<div id="lang-${idSuffix}" role="group" data-i18n-attr="aria-label:nav.lang" aria-label="${t('nav.lang')}" class="inline-flex overflow-hidden rounded border border-line bg-card">
    ${btn('zh-TW', '繁中', '繁體中文')}${btn('en', 'EN', 'English')}
  </div>`;
}

export function Header(): string {
  const links = (cls: string) =>
    NAV.map((n) => `<a href="#${n.id}" class="${cls}" data-i18n="${n.key}">${t(n.key)}</a>`).join('');
  return `
<header class="sticky top-0 z-40 border-b border-line bg-white">
  <div class="container-x flex h-16 items-center justify-between gap-4">
    <a href="#top" class="flex min-w-0 items-center gap-2.5" aria-label="MikroTik Professional Service Team">
      ${logo}
      <span class="truncate whitespace-nowrap text-sm font-bold text-ink sm:text-base" data-i18n="brand">${t('brand')}</span>
    </a>
    <nav class="hidden items-center gap-4 xl:flex" aria-label="${t('nav.mainNav')}" data-i18n-attr="aria-label:nav.mainNav">
      ${links('whitespace-nowrap text-sm font-medium text-body hover:text-brand')}
    </nav>
    <div class="flex items-center gap-3">
      <div class="hidden sm:block">${langToggle('d')}</div>
      <a href="#contact" class="btn btn-primary hidden whitespace-nowrap md:inline-flex" data-i18n="nav.cta">${t('nav.cta')}</a>
      <button id="menu-btn" type="button" class="inline-flex h-10 w-10 items-center justify-center rounded border border-line text-ink xl:hidden" aria-expanded="false" aria-controls="drawer" data-i18n-attr="aria-label:nav.menuOpen" aria-label="${t('nav.menuOpen')}">
        <span data-icon-open>${icon('menu')}</span><span data-icon-close class="hidden">${icon('x')}</span>
      </button>
    </div>
  </div>
  <div id="drawer" class="hidden border-t border-line bg-white xl:hidden">
    <nav class="container-x flex flex-col py-2" aria-label="${t('nav.mainNav')}" data-i18n-attr="aria-label:nav.mainNav">
      ${links('border-b border-line py-3 text-base font-medium text-ink')}
    </nav>
    <div class="container-x flex items-center justify-between gap-3 py-4">
      ${langToggle('m')}
      <a href="#contact" class="btn btn-primary whitespace-nowrap" data-i18n="nav.cta">${t('nav.cta')}</a>
    </div>
  </div>
</header>`;
}

export function initHeader(): void {
  const btn = document.getElementById('menu-btn') as HTMLButtonElement;
  const drawer = document.getElementById('drawer') as HTMLElement;
  const openIcon = btn.querySelector('[data-icon-open]') as HTMLElement;
  const closeIcon = btn.querySelector('[data-icon-close]') as HTMLElement;

  const setOpen = (open: boolean, restoreFocus = false) => {
    drawer.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', t(open ? 'nav.menuClose' : 'nav.menuOpen'));
    btn.dataset.i18nAttr = `aria-label:${open ? 'nav.menuClose' : 'nav.menuOpen'}`;
    openIcon.classList.toggle('hidden', open);
    closeIcon.classList.toggle('hidden', !open);
    if (!open && restoreFocus) btn.focus();
  };

  btn.addEventListener('click', () => setOpen(drawer.classList.contains('hidden')));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) setOpen(false, true);
  });
  window.matchMedia('(min-width: 1280px)').addEventListener('change', (m) => {
    if (m.matches) setOpen(false);
  });

  const paint = () => {
    document.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((b) => {
      const active = b.dataset.lang === getLang();
      b.setAttribute('aria-pressed', String(active));
      b.className = `lang-btn whitespace-nowrap px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
        active ? 'bg-brand text-white' : 'bg-card text-body hover:text-brand'
      }`;
    });
  };
  document.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((b) =>
    b.addEventListener('click', () => setLang(b.dataset.lang as Lang)),
  );
  onLangChange(paint);
  paint();
}

