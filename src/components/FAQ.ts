import { i, t } from '../i18n';
import { icon } from '../icons';

export function FAQ(): string {
  const items = [0, 1, 2, 3, 4]
    .map(
      (n) => `
    <li class="border-b border-line last:border-b-0">
      <h3>
        <button type="button" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-ink hover:text-brand" aria-expanded="false" aria-controls="faq-p-${n}" id="faq-b-${n}">
          <span data-i18n="faq.items.${n}.q">${t(`faq.items.${n}.q`)}</span>
          <span class="shrink-0 text-brand transition-transform" data-chev>${icon('chevron')}</span>
        </button>
      </h3>
      <div id="faq-p-${n}" role="region" aria-labelledby="faq-b-${n}" class="acc-panel" data-open="false">
        <div><p class="px-5 pb-5 text-sm leading-relaxed" data-i18n="faq.items.${n}.a">${t(`faq.items.${n}.a`)}</p></div>
      </div>
    </li>`,
    )
    .join('');
  return `
<section id="faq" class="section">
  <div class="container-x max-w-4xl">
    ${i('p', 'faq.eyebrow', 'eyebrow')}
    ${i('h2', 'faq.title', 'h2')}
    <ul class="card mt-8 overflow-hidden">${items}</ul>
  </div>
</section>`;
}

export function initFAQ(): void {
  document.querySelectorAll<HTMLButtonElement>('#faq button[aria-controls]').forEach((b) =>
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      const panel = document.getElementById(b.getAttribute('aria-controls') as string) as HTMLElement;
      panel.dataset.open = String(open);
      (b.querySelector('[data-chev]') as HTMLElement).style.transform = open ? 'rotate(180deg)' : '';
    }),
  );
}
