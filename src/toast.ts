let timer: number | undefined;

export function toast(message: string): void {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.className =
      'toast pointer-events-none fixed bottom-5 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded border border-brand-dark bg-brand-dark px-4 py-2.5 text-sm text-white opacity-0';
    document.body.appendChild(el);
  }
  el.textContent = message;
  requestAnimationFrame(() => {
    el!.style.opacity = '1';
  });
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    el!.style.opacity = '0';
  }, 2400);
}
