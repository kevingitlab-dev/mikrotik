import { i, t } from '../i18n';
import { icon } from '../icons';

function box(x: number, y: number, w: number, h: number, key: string | null, literal: string | null, opts: { key?: boolean; sub?: string } = {}): string {
  const cls = opts.key ? 'node-key' : 'node';
  const cy = y + h / 2;
  const label = key
    ? `<text x="${x + w / 2}" y="${opts.sub ? cy - 3 : cy + 5}" text-anchor="middle" font-size="13" font-weight="600" data-i18n="${key}">${t(key)}</text>`
    : `<text x="${x + w / 2}" y="${opts.sub ? cy - 3 : cy + 5}" text-anchor="middle" font-size="13" font-weight="600">${literal}</text>`;
  const sub = opts.sub ? `<text class="sub" x="${x + w / 2}" y="${cy + 13}" text-anchor="middle" font-size="10.5">${opts.sub}</text>` : '';
  return `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>${label}${sub}`;
}

function diagram(): string {
  return `
<svg class="topo w-full" viewBox="0 0 520 390" role="img" aria-label="${t('hero.diagramLabel')}" data-i18n-attr="aria-label:hero.diagramLabel" xmlns="http://www.w3.org/2000/svg">
  <rect x="0.75" y="0.75" width="518.5" height="388.5" rx="4" fill="#fff" stroke="#E2E8F0"/>
  <text class="sub" x="20" y="30" font-size="11" data-i18n="hero.wan">${t('hero.wan')}</text>
  <path class="link" d="M120 72H145V122H170M120 138H145V134H170"/>
  <path class="link" d="M270 128h50"/>
  <path class="link" d="M370 156v84"/>
  <path class="tunnel" d="M335 156 100 280"/>
  <path class="tunnel" d="M360 156 240 280"/>
  ${box(20, 50, 100, 44, null, 'ISP 1')}
  ${box(20, 116, 100, 44, null, 'ISP 2')}
  ${box(170, 100, 100, 56, 'hero.firewall', null, { key: true, sub: 'filter / NAT' })}
  ${box(320, 100, 100, 56, 'hero.core', null, { sub: 'RouterOS v7' })}
  ${box(320, 240, 100, 44, 'hero.lan', null)}
  ${box(30, 280, 130, 50, 'hero.branch', null, { sub: 'Site A' })}
  ${box(180, 280, 130, 50, 'hero.branch', null, { sub: 'Site B' })}
  <text class="amber" x="20" y="365" font-size="11" font-weight="600" data-i18n="hero.mesh">${t('hero.mesh')}</text>
  <text class="sub" x="150" y="365" font-size="11">wg0 · 51820/udp</text>
</svg>`;
}

export function Hero(): string {
  return `
<section id="top" class="grid-bg border-b border-line">
  <div class="container-x grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
    <div>
      <p class="inline-block rounded border border-amber/40 bg-white px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider text-amber sm:text-xs" data-i18n="hero.badge">${t('hero.badge')}</p>
      <h1 class="mt-5 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]" data-i18n="hero.title">${t('hero.title')}</h1>
      <p class="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg" data-i18n="hero.subtitle">${t('hero.subtitle')}</p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="#contact" class="btn btn-primary">${i('span', 'hero.cta1')}${icon('arrow', 'h-4 w-4')}</a>
        <a href="#services" class="btn btn-secondary">${i('span', 'hero.cta2')}</a>
      </div>
      <dl class="mt-10 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3">
        <div><dt class="text-xs text-muted" data-i18n="hero.stat1">${t('hero.stat1')}</dt><dd class="mt-1 font-mono text-sm font-medium text-ink">v6 / v7</dd></div>
        <div><dt class="text-xs text-muted" data-i18n="hero.stat2">${t('hero.stat2')}</dt><dd class="mt-1 text-sm font-medium text-ink" data-i18n="hero.stat2v">${t('hero.stat2v')}</dd></div>
        <div><dt class="text-xs text-muted" data-i18n="hero.stat3">${t('hero.stat3')}</dt><dd class="mt-1 text-sm font-medium text-ink" data-i18n="hero.stat3v">${t('hero.stat3v')}</dd></div>
      </dl>
    </div>
    <div class="min-w-0">${diagram()}</div>
  </div>
</section>`;
}
