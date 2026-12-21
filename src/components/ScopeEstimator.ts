import { i, t, onLangChange } from '../i18n';
import { icon } from '../icons';
import { CONTACT } from '../constants';
import { toast } from '../toast';

const TYPES = ['vpn', 'security', 'lb', 'wisp', 'capsman', 'migrate'] as const;
type TypeKey = (typeof TYPES)[number];

const state = {
  types: new Set<TypeKey>(),
  scale: 0,
  env: '',
  timeline: 1,
  name: '',
  contact: '',
};

export function ScopeEstimator(): string {
  const types = TYPES.map(
    (k) => `
    <label class="flex cursor-pointer items-center gap-3 rounded border border-line bg-white px-3 py-2.5 text-sm hover:border-brand has-[:checked]:border-brand has-[:checked]:bg-alt">
      <input type="checkbox" name="type" value="${k}" class="h-4 w-4 shrink-0 accent-[#0F4C81]">
      <span data-i18n="est.types.${k}">${t(`est.types.${k}`)}</span>
    </label>`,
  ).join('');
  const opts = (base: string, n: number, sel: number) =>
    Array.from({ length: n }, (_, k) => `<option value="${k}"${k === sel ? ' selected' : ''} data-i18n="${base}.${k}">${t(`${base}.${k}`)}</option>`).join('');
  const lbl = (k: string, id: string) => `<label for="${id}" class="mb-1.5 block text-sm font-medium text-ink" data-i18n="${k}">${t(k)}</label>`;

  return `
<section id="contact" class="section border-t border-line bg-alt">
  <div class="container-x">
    ${i('p', 'est.eyebrow', 'eyebrow')}
    ${i('h2', 'est.title', 'h2')}
    ${i('p', 'est.intro', 'lead')}
    <div class="mt-10 grid gap-6 lg:grid-cols-2">
      <form id="est-form" class="card space-y-5 p-5 sm:p-6" novalidate>
        <fieldset>
          <legend class="mb-2 text-sm font-medium text-ink" data-i18n="est.typeLabel">${t('est.typeLabel')}</legend>
          <div class="grid gap-2 sm:grid-cols-2">${types}</div>
        </fieldset>
        <div>${lbl('est.scaleLabel', 'f-scale')}<select id="f-scale" class="field">${opts('est.scale', 4, 0)}</select></div>
        <div>${lbl('est.envLabel', 'f-env')}<textarea id="f-env" rows="4" class="field" maxlength="800" placeholder="${t('est.envPlaceholder')}" data-i18n-attr="placeholder:est.envPlaceholder"></textarea></div>
        <div>${lbl('est.timelineLabel', 'f-time')}<select id="f-time" class="field">${opts('est.timeline', 4, 1)}</select></div>
        <div class="grid gap-5 sm:grid-cols-2">
          <div>${lbl('est.nameLabel', 'f-name')}<input id="f-name" type="text" autocomplete="name" class="field" maxlength="80"></div>
          <div>${lbl('est.contactLabel', 'f-contact')}<input id="f-contact" type="text" autocomplete="email" class="field" maxlength="120"></div>
        </div>
      </form>

      <div class="flex min-w-0 flex-col gap-4">
        <section class="card flex-1 p-5 sm:p-6" aria-labelledby="sum-title">
          <div class="flex items-center justify-between gap-3 border-b border-line pb-3">
            <h3 id="sum-title" class="flex items-center gap-2 font-semibold text-ink">${icon('file', 'h-5 w-5 text-brand')}<span data-i18n="est.summaryTitle">${t('est.summaryTitle')}</span></h3>
            <span class="tag">RouterOS</span>
          </div>
          <div id="summary" class="mt-4 text-sm" aria-live="polite"></div>
        </section>
        <section class="card p-5 sm:p-6" aria-labelledby="ch-title">
          <h3 id="ch-title" class="mb-3 text-sm font-semibold text-ink" data-i18n="est.channelsTitle">${t('est.channelsTitle')}</h3>
          <div class="grid gap-2 sm:grid-cols-2">
            <button id="btn-copy" type="button" class="btn btn-primary">${icon('copy', 'h-4 w-4')}<span data-i18n="est.copy">${t('est.copy')}</span></button>
            <a id="btn-mail" href="mailto:${CONTACT.email}" class="btn btn-secondary">${icon('mail', 'h-4 w-4')}<span data-i18n="est.email">${t('est.email')}</span></a>
            <a id="btn-tg" href="${CONTACT.telegramUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${icon('send', 'h-4 w-4')}<span><span data-i18n="est.telegram">${t('est.telegram')}</span> <span class="font-mono text-xs">${CONTACT.telegramHandle}</span></span></a>
            <a href="${CONTACT.formUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${icon('external', 'h-4 w-4')}<span data-i18n="est.form">${t('est.form')}</span></a>
          </div>
          <p class="mt-3 text-xs text-body" data-i18n="est.noBackend">${t('est.noBackend')}</p>
        </section>
      </div>
    </div>
  </div>
</section>`;
}

function summaryLines(): string[] | null {
  if (state.types.size === 0) return null;
  const empty = t('est.empty');
  const types = TYPES.filter((k) => state.types.has(k))
    .map((k) => t(`est.types.${k}`))
    .join(', ');
  return [
    `${t('est.fType')}: ${types}`,
    `${t('est.fScale')}: ${t(`est.scale.${state.scale}`)}`,
    `${t('est.fEnv')}: ${state.env.trim() || empty}`,
    `${t('est.fTimeline')}: ${t(`est.timeline.${state.timeline}`)}`,
    `${t('est.fName')}: ${state.name.trim() || empty}`,
    `${t('est.fContact')}: ${state.contact.trim() || empty}`,
  ];
}

function plainText(): string {
  const lines = summaryLines();
  if (!lines) return '';
  return [`[${t('est.summaryHeading')}]`, ...lines].join('\n');
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}

function renderSummary(): void {
  const box = document.getElementById('summary') as HTMLElement;
  const mail = document.getElementById('btn-mail') as HTMLAnchorElement;
  const lines = summaryLines();
  if (!lines) {
    box.innerHTML = `<p class="rounded border border-dashed border-slate-300 bg-paper p-4 text-body">${esc(t('est.needType'))}</p>`;
    mail.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t('est.mailSubject'))}`;
    return;
  }
  box.innerHTML =
    `<p class="mb-3 font-mono text-xs font-medium text-amber">${esc(t('est.summaryHeading'))}</p><dl class="divide-y divide-line">` +
    lines
      .map((l) => {
        const idx = l.indexOf(': ');
        return `<div class="grid gap-1 py-2 sm:grid-cols-[8rem_1fr] sm:gap-3"><dt class="text-xs font-medium text-muted">${esc(l.slice(0, idx))}</dt><dd class="min-w-0 whitespace-pre-wrap break-words text-ink">${esc(l.slice(idx + 2))}</dd></div>`;
      })
      .join('') +
    '</dl>';
  mail.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t('est.mailSubject'))}&body=${encodeURIComponent(plainText())}`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

export function preselect(type: string): void {
  if (!(TYPES as readonly string[]).includes(type)) return;
  state.types = new Set<TypeKey>([type as TypeKey]);
  syncChecks();
  renderSummary();
  document.getElementById('contact')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function syncChecks(): void {
  document.querySelectorAll<HTMLInputElement>('#est-form input[name="type"]').forEach((c) => {
    c.checked = state.types.has(c.value as TypeKey);
  });
}

export function initEstimator(): void {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  document.querySelectorAll<HTMLInputElement>('#est-form input[name="type"]').forEach((c) =>
    c.addEventListener('change', () => {
      if (c.checked) state.types.add(c.value as TypeKey);
      else state.types.delete(c.value as TypeKey);
      renderSummary();
    }),
  );
  $<HTMLSelectElement>('f-scale').addEventListener('change', (e) => {
    state.scale = Number((e.target as HTMLSelectElement).value);
    renderSummary();
  });
  $<HTMLSelectElement>('f-time').addEventListener('change', (e) => {
    state.timeline = Number((e.target as HTMLSelectElement).value);
    renderSummary();
  });
  $<HTMLTextAreaElement>('f-env').addEventListener('input', (e) => {
    state.env = (e.target as HTMLTextAreaElement).value;
    renderSummary();
  });
  $<HTMLInputElement>('f-name').addEventListener('input', (e) => {
    state.name = (e.target as HTMLInputElement).value;
    renderSummary();
  });
  $<HTMLInputElement>('f-contact').addEventListener('input', (e) => {
    state.contact = (e.target as HTMLInputElement).value;
    renderSummary();
  });
  $('est-form').addEventListener('submit', (e) => e.preventDefault());

  $('btn-copy').addEventListener('click', async () => {
    const text = plainText();
    if (!text) {
      toast(t('est.needType'));
      return;
    }
    toast((await copyText(text)) ? t('est.copied') : t('est.copyFail'));
  });
  $('btn-mail').addEventListener('click', (e) => {
    if (!plainText()) {
      e.preventDefault();
      toast(t('est.needType'));
    }
  });
  document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((b) =>
    b.addEventListener('click', () => preselect(b.dataset.preset as string)),
  );

  onLangChange(renderSummary);
  renderSummary();
}
