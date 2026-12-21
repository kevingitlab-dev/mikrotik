import zh from './zh-TW.json';
import en from './en.json';

export type Lang = 'zh-TW' | 'en';
type Dict = typeof zh;

const dicts: Record<Lang, Dict> = { 'zh-TW': zh, en };
const STORAGE_KEY = 'ros-lang';

let current: Lang = 'zh-TW';
const listeners: Array<(l: Lang) => void> = [];

function lookup(dict: unknown, key: string): string | undefined {
  let node: unknown = dict;
  for (const part of key.split('.')) {
    if (node === null || typeof node !== 'object') return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === 'string' ? node : undefined;
}

export function t(key: string, vars?: Record<string, string | number>): string {
  let s = lookup(dicts[current], key) ?? lookup(dicts['zh-TW'], key);
  if (s === undefined) {
    if (import.meta.env.DEV) console.warn('[i18n] missing key:', key);
    return key;
  }
  if (vars) for (const k of Object.keys(vars)) s = s.replace(`{${k}}`, String(vars[k]));
  return s;
}

export function getLang(): Lang {
  return current;
}

export function onLangChange(fn: (l: Lang) => void): void {
  listeners.push(fn);
}

export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'zh-TW' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh-TW' : 'en';
}

/** Fill every [data-i18n] / [data-i18n-attr] node under root. */
export function applyI18n(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n as string, el.dataset.i18nYear ? { year: yearValue() } : undefined);
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-attr]').forEach((el) => {
    (el.dataset.i18nAttr as string).split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
    });
  });
}

export function yearValue(): number {
  return Math.max(2026, new Date().getFullYear());
}

function updateHead(): void {
  document.documentElement.lang = current;
  document.title = t('meta.title');
  const set = (sel: string, val: string) => document.querySelector(sel)?.setAttribute('content', val);
  set('meta[name="description"]', t('meta.description'));
  set('meta[property="og:title"]', t('meta.ogTitle'));
  set('meta[property="og:description"]', t('meta.description'));
  set('meta[property="og:locale"]', t('meta.locale'));
  set('meta[name="twitter:title"]', t('meta.ogTitle'));
  set('meta[name="twitter:description"]', t('meta.description'));
}

export function setLang(lang: Lang, persist = true): void {
  current = lang;
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }
  updateHead();
  applyI18n();
  listeners.forEach((fn) => fn(lang));
}

export function initLang(): void {
  current = detectLang();
}

/** Element helper: <tag data-i18n=key>translated</tag> */
export function i(tag: string, key: string, cls = '', extra = ''): string {
  return `<${tag} data-i18n="${key}" class="${cls}" ${extra}>${t(key)}</${tag}>`;
}
