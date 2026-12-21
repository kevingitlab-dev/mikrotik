import { i, t } from '../i18n';
import { icon } from '../icons';

const CERTS = [
  { file: 'MTCNA.png', code: 'MTCNA' },
  { file: 'MTCRE.png', code: 'MTCRE' },
  { file: 'certified-in-cybersecurity-cc.png', code: 'ISC2 CC' },
  { file: 'fortinet-certified-professional-network-security.png', code: 'FCP-NS' },
  { file: 'google-cybersecurity-certificate.png', code: 'GOOGLE CYBERSEC' },
];
const VALUE_ICONS = ['target', 'coins', 'handshake'];

export function Credentials(): string {
  const certs = CERTS.map(
    (c, n) => `
    <li class="card flex flex-col p-3">
      <div class="flex h-24 items-center justify-center rounded bg-white">
        <img src="/assets/certs/${c.file}" alt="${c.code}" data-i18n-attr="alt:about.certs.${n}.name" loading="lazy" decoding="async" class="max-h-20 max-w-full object-contain">
      </div>
      <p class="mt-3 font-mono text-xs font-medium text-amber">${c.code}</p>
      <p class="mt-1 text-xs leading-snug text-body" data-i18n="about.certs.${n}.name">${t(`about.certs.${n}.name`)}</p>
    </li>`,
  ).join('');
  const values = [0, 1, 2]
    .map(
      (n) => `
    <li class="card flex flex-col p-5">
      <span class="flex h-10 w-10 items-center justify-center rounded border border-line bg-alt text-brand">${icon(VALUE_ICONS[n])}</span>
      <h4 class="mt-4 font-semibold text-ink" data-i18n="about.values.${n}.title">${t(`about.values.${n}.title`)}</h4>
      <p class="mt-2 text-sm leading-relaxed" data-i18n="about.values.${n}.desc">${t(`about.values.${n}.desc`)}</p>
    </li>`,
    )
    .join('');
  return `
<section id="about" class="section">
  <div class="container-x">
    ${i('p', 'about.eyebrow', 'eyebrow')}
    ${i('h2', 'about.title', 'h2')}
    ${i('p', 'about.intro', 'lead')}
    <div class="mt-8 flex flex-wrap gap-2 font-mono text-xs">
      ${['MikroTik Certified Consultant', 'MTCNA', 'MTCRE', 'ISO 27001:2022 LA', 'Google Cybersecurity', 'Fortinet FCP-NS'].map((x) => `<span class="tag">${x}</span>`).join('')}
    </div>
    ${i('h3', 'about.certTitle', 'mt-10 text-sm font-semibold text-ink')}
    <ul class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">${certs}</ul>
    ${i('h3', 'about.valuesTitle', 'mt-12 text-sm font-semibold text-ink')}
    <ul class="mt-4 grid gap-4 md:grid-cols-3">${values}</ul>
  </div>
</section>`;
}
