import zh from './zh-TW.json';
import en from './en.json';

export type Lang = 'zh-TW' | 'en';
export type Dict = typeof zh;

export const dicts: Record<Lang, Dict> = { 'zh-TW': zh, en: en as Dict };

export const getDict = (lang: Lang): Dict => dicts[lang];

/** Route helper: path('en','ai-cluster') => /en/ai-cluster/ */
export function path(lang: Lang, page = '', hash = ''): string {
  const base = lang === 'en' ? '/en/' : '/';
  return `${base}${page ? page + '/' : ''}${hash ? '#' + hash : ''}`;
}

export const other = (lang: Lang): Lang => (lang === 'en' ? 'zh-TW' : 'en');
export const year = (): number => Math.max(2026, new Date().getFullYear());
