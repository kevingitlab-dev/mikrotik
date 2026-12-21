import { i, t } from '../i18n';
import { icon } from '../icons';

const ROWS = [0, 1, 2, 3, 4];

export function Comparison(): string {
  const tableRows = ROWS.map(
    (n) => `
      <tr class="border-t border-line">
        <th scope="row" class="px-4 py-4 text-left align-top text-sm font-semibold text-ink" data-i18n="comparison.rows.${n}.label">${t(`comparison.rows.${n}.label`)}</th>
        <td class="border-x-2 border-brand bg-white px-4 py-4 align-top text-sm font-medium text-ink" data-i18n="comparison.rows.${n}.ours">${t(`comparison.rows.${n}.ours`)}</td>
        <td class="px-4 py-4 align-top text-sm" data-i18n="comparison.rows.${n}.si">${t(`comparison.rows.${n}.si`)}</td>
        <td class="px-4 py-4 align-top text-sm" data-i18n="comparison.rows.${n}.freelance">${t(`comparison.rows.${n}.freelance`)}</td>
      </tr>`,
  ).join('');

  const cards = ROWS.map(
    (n) => `
    <li class="card overflow-hidden">
      <h3 class="border-b border-line bg-alt px-4 py-3 text-sm font-semibold text-ink" data-i18n="comparison.rows.${n}.label">${t(`comparison.rows.${n}.label`)}</h3>
      <dl class="divide-y divide-line text-sm">
        <div class="border-l-4 border-brand bg-white px-4 py-3">
          <dt class="flex items-center gap-1.5 font-mono text-xs font-medium text-brand-dark">${icon('check', 'h-4 w-4')}<span data-i18n="comparison.ours">${t('comparison.ours')}</span></dt>
          <dd class="mt-1 font-medium text-ink" data-i18n="comparison.rows.${n}.ours">${t(`comparison.rows.${n}.ours`)}</dd>
        </div>
        <div class="px-4 py-3"><dt class="font-mono text-xs text-muted" data-i18n="comparison.si">${t('comparison.si')}</dt><dd class="mt-1" data-i18n="comparison.rows.${n}.si">${t(`comparison.rows.${n}.si`)}</dd></div>
        <div class="px-4 py-3"><dt class="font-mono text-xs text-muted" data-i18n="comparison.freelance">${t('comparison.freelance')}</dt><dd class="mt-1" data-i18n="comparison.rows.${n}.freelance">${t(`comparison.rows.${n}.freelance`)}</dd></div>
      </dl>
    </li>`,
  ).join('');

  return `
<section id="comparison" class="section border-y border-line bg-alt">
  <div class="container-x">
    ${i('p', 'comparison.eyebrow', 'eyebrow')}
    ${i('h2', 'comparison.title', 'h2')}
    ${i('p', 'comparison.intro', 'lead')}
    <div class="card mt-10 hidden overflow-hidden md:block">
      <table class="w-full table-fixed border-collapse">
        <thead>
          <tr class="bg-white">
            <th scope="col" class="w-[16%] px-4 py-3 text-left text-xs font-medium text-body" data-i18n="comparison.criteria">${t('comparison.criteria')}</th>
            <th scope="col" class="w-[30%] rounded-none border-x-2 border-t-2 border-brand bg-brand px-4 py-3 text-left text-sm font-semibold text-white">
              <span data-i18n="comparison.ours">${t('comparison.ours')}</span>
            </th>
            <th scope="col" class="w-[27%] px-4 py-3 text-left text-sm font-semibold text-ink" data-i18n="comparison.si">${t('comparison.si')}</th>
            <th scope="col" class="w-[27%] px-4 py-3 text-left text-sm font-semibold text-ink" data-i18n="comparison.freelance">${t('comparison.freelance')}</th>
          </tr>
        </thead>
        <tbody class="bg-paper">${tableRows}</tbody>
      </table>
    </div>
    <ul class="mt-10 grid gap-4 md:hidden">${cards}</ul>
  </div>
</section>`;
}

export function Process(): string {
  const steps = [0, 1, 2, 3, 4]
    .map(
      (n) => `
    <li class="relative flex gap-4 pb-8 last:pb-0 lg:block lg:pb-0 lg:text-left">
      <div class="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-brand bg-white font-mono text-sm font-bold text-brand">0${n + 1}</div>
      <div class="lg:mt-4">
        <h3 class="font-semibold text-ink" data-i18n="process.steps.${n}.title">${t(`process.steps.${n}.title`)}</h3>
        <p class="mt-1 text-sm leading-relaxed" data-i18n="process.steps.${n}.desc">${t(`process.steps.${n}.desc`)}</p>
      </div>
      ${n < 4 ? '<span class="absolute left-[21px] top-11 h-[calc(100%-2.75rem)] w-px bg-line lg:hidden" aria-hidden="true"></span>' : ''}
    </li>`,
    )
    .join('');
  return `
<section id="process" class="section">
  <div class="container-x">
    ${i('p', 'process.eyebrow', 'eyebrow')}
    ${i('h2', 'process.title', 'h2')}
    ${i('p', 'process.intro', 'lead')}
    <div class="relative mt-10">
      <span class="absolute left-[22px] right-[10%] top-[22px] hidden h-px bg-line lg:block" aria-hidden="true"></span>
      <ol class="relative grid gap-0 lg:grid-cols-5 lg:gap-6">${steps}</ol>
    </div>
  </div>
</section>`;
}
