import { i, t } from '../i18n';
import { icon } from '../icons';

const FLAGSHIP = [
  { icon: 'network', preset: 'vpn', tags: ['Hub & Spoke', 'OSPF', 'IPsec', 'VRRP'] },
  { icon: 'shield', preset: 'security', tags: ['Firewall', 'RouterOS v7', 'ISO 27001', 'Audit'] },
  { icon: 'lock', preset: 'vpn', tags: ['WireGuard', 'Site-to-Site', 'Road Warrior', 'Key rotation'] },
];
const ADVANCED = ['lock', 'route', 'gauge', 'split', 'server', 'wifi', 'radar'];

export function Services(): string {
  const flagship = FLAGSHIP.map(
    (f, n) => `
    <li class="card flex flex-col p-6">
      <span class="flex h-11 w-11 items-center justify-center rounded border border-line bg-alt text-brand">${icon(f.icon, 'h-6 w-6')}</span>
      <h4 class="mt-4 text-lg font-semibold leading-snug text-ink" data-i18n="services.flagship.${n}.title">${t(`services.flagship.${n}.title`)}</h4>
      <p class="mt-2 text-sm leading-relaxed" data-i18n="services.flagship.${n}.desc">${t(`services.flagship.${n}.desc`)}</p>
      <div class="mt-4 flex flex-wrap gap-1.5">${f.tags.map((x) => `<span class="tag">${x}</span>`).join('')}</div>
      <button type="button" data-preset="${f.preset}" class="btn btn-secondary mt-auto w-full justify-between">
        <span class="mt-0" data-i18n="services.consult">${t('services.consult')}</span>${icon('arrow', 'h-4 w-4')}
      </button>
    </li>`,
  ).join('');
  const advanced = ADVANCED.map(
    (ic, n) => `
    <li class="flex gap-4 bg-card p-5">
      <span class="mt-0.5 shrink-0 text-brand">${icon(ic, 'h-6 w-6')}</span>
      <div>
        <h4 class="font-mono text-sm font-semibold text-ink" data-i18n="services.advanced.${n}.title">${t(`services.advanced.${n}.title`)}</h4>
        <p class="mt-1 text-sm leading-relaxed" data-i18n="services.advanced.${n}.desc">${t(`services.advanced.${n}.desc`)}</p>
      </div>
    </li>`,
  ).join('');
  return `
<section id="services" class="section border-y border-line bg-alt">
  <div class="container-x">
    ${i('p', 'services.eyebrow', 'eyebrow')}
    ${i('h2', 'services.title', 'h2')}
    ${i('p', 'services.intro', 'lead')}
    ${i('h3', 'services.flagshipTitle', 'mt-10 text-sm font-semibold text-ink')}
    <ul class="mt-4 grid gap-4 lg:grid-cols-3">${flagship}</ul>
    ${i('h3', 'services.advancedTitle', 'mt-12 text-sm font-semibold text-ink')}
    <ul class="mt-4 grid gap-px overflow-hidden rounded border border-line bg-line md:grid-cols-2 lg:grid-cols-3">${advanced}
      <li class="hidden bg-card md:block" aria-hidden="true"></li>
      <li class="hidden bg-card lg:block" aria-hidden="true"></li>
    </ul>
  </div>
</section>`;
}
