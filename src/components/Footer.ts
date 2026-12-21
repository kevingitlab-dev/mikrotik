import { t, yearValue } from '../i18n';
import { icon } from '../icons';
import { CONTACT, NAV } from '../constants';
import { toast } from '../toast';

export function Footer(): string {
  const links = NAV.map(
    (n) => `<li><a href="#${n.id}" class="text-sm text-slate-200 hover:text-white" data-i18n="${n.key}">${t(n.key)}</a></li>`,
  ).join('');
  return `
<footer class="bg-ink text-slate-300">
  <div class="container-x grid gap-10 py-12 md:grid-cols-3">
    <div>
      <p class="font-bold text-white" data-i18n="brand">${t('brand')}</p>
      <p class="mt-3 max-w-xs text-sm leading-relaxed text-slate-300" data-i18n="footer.about">${t('footer.about')}</p>
    </div>
    <div>
      <h2 class="text-sm font-semibold text-white" data-i18n="footer.links">${t('footer.links')}</h2>
      <ul class="mt-3 space-y-2">${links}</ul>
    </div>
    <div>
      <h2 class="text-sm font-semibold text-white" data-i18n="footer.contact">${t('footer.contact')}</h2>
      <ul class="mt-3 space-y-2 text-sm">
        <li class="flex flex-wrap items-center gap-2">${icon('mail', 'h-4 w-4 shrink-0')}<a class="break-all font-mono text-xs text-slate-200 hover:text-white" href="mailto:${CONTACT.email}">${CONTACT.email}</a>
          <button type="button" id="copy-email" class="inline-flex items-center gap-1 rounded border border-slate-500 px-2 py-1 text-xs text-slate-200 hover:border-white hover:text-white">${icon('copy', 'h-3.5 w-3.5')}<span data-i18n="footer.copyEmail">${t('footer.copyEmail')}</span></button></li>
        <li class="flex items-center gap-2">${icon('send', 'h-4 w-4 shrink-0')}<a class="font-mono text-xs text-slate-200 hover:text-white" href="${CONTACT.telegramUrl}" target="_blank" rel="noopener noreferrer">Telegram ${CONTACT.telegramHandle}</a></li>
        <li class="flex items-center gap-2">${icon('external', 'h-4 w-4 shrink-0')}<a class="text-slate-200 hover:text-white" href="${CONTACT.formUrl}" target="_blank" rel="noopener noreferrer" data-i18n="est.form">${t('est.form')}</a></li>
      </ul>
    </div>
  </div>
  <div class="border-t border-slate-700">
    <p class="container-x py-5 text-xs text-slate-300" data-i18n="footer.copy" data-i18n-year="1">${t('footer.copy', { year: yearValue() })}</p>
  </div>
</footer>`;
}

export function initFooter(): void {
  document.getElementById('copy-email')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      toast(t('footer.emailCopied'));
    } catch {
      toast(t('est.copyFail'));
    }
  });
}
