import { i, t } from '../i18n';
import { icon } from '../icons';

type Opt = { key?: boolean; sub?: string; subKey?: string };

/** Node box. `k` = i18n key (translated) or `lit` = literal technical label. */
function node(x: number, y: number, w: number, h: number, label: { k?: string; lit?: string }, o: Opt = {}): string {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const hasSub = !!(o.sub || o.subKey);
  const ly = hasSub ? cy - 3 : cy + 5;
  const text = label.k
    ? `<text x="${cx}" y="${ly}" text-anchor="middle" font-size="13.5" font-weight="600" data-i18n="${label.k}">${t(label.k)}</text>`
    : `<text x="${cx}" y="${ly}" text-anchor="middle" font-size="13.5" font-weight="600">${label.lit}</text>`;
  let sub = '';
  if (o.subKey) sub = `<text class="sub" x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="11.5" data-i18n="${o.subKey}">${t(o.subKey)}</text>`;
  else if (o.sub) sub = `<text class="sub" x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="11.5">${o.sub}</text>`;
  return `<rect class="${o.key ? 'node-key' : 'node'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>${text}${sub}`;
}

function label(x: number, y: number, k: string | null, lit: string | null, anchor = 'middle', cls = 'sub'): string {
  return k
    ? `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}" font-size="12" data-i18n="${k}">${t(k)}</text>`
    : `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}" font-size="12">${lit}</text>`;
}

const svgOpen = (aria: string) =>
  `<svg class="topo w-full" viewBox="0 0 480 320" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg">`;

function case1(): string {
  const p = 'cases.items.0.svg.';
  return `${svgOpen('Site-to-Site IPsec / WireGuard')}
  <path class="tunnel" d="M200 86 85 170"/>
  <path class="tunnel" d="M280 86 395 170"/>
  <path class="tunnel" d="M240 86V258"/>
  <line class="tunnel" x1="10" y1="20" x2="36" y2="20"/>
  ${label(42, 24, 'common.tunnel', null, 'start')}
  ${node(150, 36, 180, 56, { k: p + 'hq' }, { key: true, subKey: p + 'routing' })}
  ${node(10, 170, 150, 56, { k: p + 'a' }, { sub: '192.168.10.0/24' })}
  ${node(320, 170, 150, 56, { k: p + 'b' }, { sub: '192.168.20.0/24' })}
  ${node(165, 258, 150, 50, { k: p + 'remote' }, { sub: 'WireGuard peer' })}
  ${label(128, 118, null, 'IPsec', 'end', 'amber')}
  ${label(352, 118, null, 'WireGuard', 'start', 'amber')}
  ${label(250, 160, null, 'WireGuard', 'start', 'amber')}
</svg>`;
}

function case2(): string {
  const p = 'cases.items.1.svg.';
  return `${svgOpen('Hotspot + Guest Isolation')}
  <path class="link" d="M240 52V92"/>
  <path class="link" d="M205 142 95 200"/>
  <path class="link" d="M275 142 385 200"/>
  <path class="warn" d="M240 196V276"/>
  ${node(180, 6, 120, 46, { k: p + 'internet' })}
  ${node(165, 92, 150, 50, { k: p + 'gateway' }, { key: true, sub: 'RouterOS v7' })}
  ${node(10, 200, 170, 56, { k: p + 'corp' }, { sub: '10.10.10.0/24' })}
  ${node(300, 200, 170, 56, { k: p + 'guest' }, { sub: '10.20.20.0/24' })}
  ${label(240, 296, p + 'isolation', null, 'middle', 'amber')}
  ${label(385, 278, p + 'portal', null, 'middle')}
  ${label(385, 298, p + 'limit', null, 'middle')}
</svg>`;
}

function case3(): string {
  const p = 'cases.items.2.svg.';
  return `${svgOpen('Dual-WAN PCC + Failover')}
  <path class="link" d="M110 56 190 120"/>
  <path class="link" d="M370 56 290 120"/>
  <path class="link" d="M240 180V250"/>
  ${node(30, 10, 160, 46, { k: p + 'isp1' }, { sub: 'gw 203.0.113.1' })}
  ${node(290, 10, 160, 46, { k: p + 'isp2' }, { sub: 'gw 198.51.100.1' })}
  ${node(140, 120, 200, 60, { k: p + 'router' }, { key: true, subKey: p + 'pcc' })}
  ${node(140, 250, 200, 46, { k: p + 'lan' }, { sub: '192.168.88.0/24' })}
  ${label(240, 100, p + 'netwatch', null, 'middle', 'amber')}
  ${label(252, 220, null, 'Failover', 'start')}
</svg>`;
}

export function TopologyCases(): string {
  const diagrams = [case1, case2, case3];
  const items = diagrams
    .map((d, n) => {
      const parts: Array<[string, string, string]> = [
        ['cases.challenge', `cases.items.${n}.challenge`, 'target'],
        ['cases.solution', `cases.items.${n}.solution`, 'network'],
        ['cases.benefit', `cases.items.${n}.benefit`, 'check'],
      ];
      return `
    <article class="card overflow-hidden">
      <header class="border-b border-line bg-white px-5 py-4 sm:px-6">
        <p class="font-mono text-xs font-medium text-amber">${t(`cases.items.${n}.tag`)}</p>
        <h3 class="mt-1 text-lg font-semibold text-ink" data-i18n="cases.items.${n}.title">${t(`cases.items.${n}.title`)}</h3>
        <p class="mt-1 font-mono text-xs text-brand-dark" data-i18n="cases.items.${n}.subtitle">${t(`cases.items.${n}.subtitle`)}</p>
      </header>
      <div class="grid gap-0 lg:grid-cols-2">
        <div class="border-b border-line bg-paper p-4 sm:p-6 lg:border-b-0 lg:border-r">${d()}</div>
        <ol class="divide-y divide-line">
          ${parts
            .map(
              ([lk, bk, ic]) => `
          <li class="flex gap-4 p-5 sm:px-6">
            <span class="mt-0.5 text-brand">${icon(ic)}</span>
            <div>
              <h4 class="text-sm font-semibold text-ink" data-i18n="${lk}">${t(lk)}</h4>
              <p class="mt-1 text-sm leading-relaxed" data-i18n="${bk}">${t(bk)}</p>
            </div>
          </li>`,
            )
            .join('')}
        </ol>
      </div>
    </article>`;
    })
    .join('');
  return `
<section id="case-studies" class="section">
  <div class="container-x">
    ${i('p', 'cases.eyebrow', 'eyebrow')}
    ${i('h2', 'cases.title', 'h2')}
    ${i('p', 'cases.intro', 'lead')}
    <div class="mt-10 grid gap-6">${items}</div>
  </div>
</section>`;
}
