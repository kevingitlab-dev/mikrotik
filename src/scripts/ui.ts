/** Shared UI behaviour: toast, copy buttons, mobile menu, language preference. */

let timer: number | undefined;

export function toast(message: string): void {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.className =
      'toast pointer-events-none fixed bottom-5 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded border border-accent bg-panel px-4 py-2.5 text-sm text-ink opacity-0';
    document.body.appendChild(el);
  }
  el.textContent = message;
  requestAnimationFrame(() => {
    (el as HTMLElement).style.opacity = '1';
  });
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    (el as HTMLElement).style.opacity = '0';
  }, 2400);
}

export async function copyText(text: string): Promise<boolean> {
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

export function initUi(): void {
  // copy buttons: data-copy (literal) or data-copy-target (element id)
  document.querySelectorAll<HTMLElement>('[data-copy], [data-copy-target]').forEach((b) =>
    b.addEventListener('click', async () => {
      const targetId = b.dataset.copyTarget;
      const text = targetId ? (document.getElementById(targetId)?.textContent ?? '') : (b.dataset.copy ?? '');
      const ok = await copyText(text);
      toast(ok ? (b.dataset.toast ?? 'OK') : (b.dataset.fail ?? 'Copy failed'));
    }),
  );

  // language preference
  document.querySelectorAll<HTMLAnchorElement>('[data-set-lang]').forEach((a) =>
    a.addEventListener('click', () => {
      try {
        localStorage.setItem('ros-lang', a.dataset.setLang as string);
      } catch {
        /* ignore */
      }
    }),
  );

  // mobile menu
  const btn = document.getElementById('menu-btn') as HTMLButtonElement | null;
  const drawer = document.getElementById('drawer');
  if (btn && drawer) {
    const iconOpen = btn.querySelector('[data-icon-open]') as HTMLElement;
    const iconClose = btn.querySelector('[data-icon-close]') as HTMLElement;
    const setOpen = (open: boolean, focus = false) => {
      drawer.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', (open ? btn.dataset.closeLabel : btn.dataset.openLabel) ?? '');
      iconOpen.classList.toggle('hidden', open);
      iconClose.classList.toggle('hidden', !open);
      if (!open && focus) btn.focus();
    };
    btn.addEventListener('click', () => setOpen(drawer.classList.contains('hidden')));
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.classList.contains('hidden')) setOpen(false, true);
    });
    window.matchMedia('(min-width: 1280px)').addEventListener('change', (m) => {
      if (m.matches) setOpen(false);
    });
  }
}
