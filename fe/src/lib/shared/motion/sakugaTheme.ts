export function syncSakugaPalette(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const fx = window.SakugaFX;
  if (!fx?.P) return;

  const root = document.documentElement;
  const css = getComputedStyle(root);
  const readVar = (name: string, fallback: string) =>
    css.getPropertyValue(name).trim() || fallback;

  const isDark = root.getAttribute('data-theme') === 'dark';
  const surface = readVar('--surface', isDark ? '#1c2420' : '#ffffff');
  const background = readVar('--background', isDark ? '#121714' : '#fbfbf9');
  const text = readVar('--text', isDark ? '#eff4f1' : '#1a201c');
  const sage = readVar('--sage', isDark ? '#8ab09c' : '#789d8e');
  const sageDeep = readVar('--sage-deep', '#4e6b5f');
  const primary = readVar('--primary', isDark ? '#8ab09c' : '#4e6b5f');
  const border = readVar('--border', isDark ? '#4a5d52' : '#1a201c');
  const borderSubtle = readVar('--border-subtle', isDark ? '#2b3931' : '#d3ded7');

  if (isDark) {
    fx.P.fill = text;
    fx.P.shade = sage;
    fx.P.shadeDeep = sageDeep;
    fx.P.line = border;
    fx.P.accent = primary;
    fx.P.ink = background;
    fx.P.sfx = [sageDeep, text];
  } else {
    fx.P.fill = surface;
    fx.P.shade = borderSubtle;
    fx.P.shadeDeep = sage;
    fx.P.line = sageDeep;
    fx.P.accent = primary;
    fx.P.ink = text;
    fx.P.sfx = [sageDeep, surface];
  }
}

export function observeSakugaTheme(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  syncSakugaPalette();
  const rafId = window.requestAnimationFrame(() => syncSakugaPalette());

  const observer = new MutationObserver(() => {
    syncSakugaPalette();
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  return () => {
    window.cancelAnimationFrame(rafId);
    observer.disconnect();
  };
}
