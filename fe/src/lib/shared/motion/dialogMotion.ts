import { cubicOut } from 'svelte/easing';
import { prefersReducedMotion } from 'svelte/motion';
import type { TransitionConfig } from 'svelte/transition';

/**
 * Smooth exponential deceleration curve (comparable to cubic-bezier(0.16, 1, 0.3, 1))
 * for crisp, authoritative modal entrances without harsh snapping or cartoon bounce.
 */
export function expoOut(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - 2 ** (-10 * t);
}

export interface DialogOverlayParams {
  blur?: number;
  inDuration?: number;
  outDuration?: number;
}

/**
 * Independent backdrop transition aligned with shadcn/ui DialogOverlay:
 * fades opacity and smoothly ramps backdrop-filter blur without multiplying child opacity.
 */
export function dialogOverlay(
  _node: Element,
  params: DialogOverlayParams = {},
  options?: { direction?: 'in' | 'out' | 'both' },
): TransitionConfig {
  if (prefersReducedMotion.current) {
    return { duration: 0 };
  }

  const isOut = options?.direction === 'out';
  const { blur = 4, inDuration = 240, outDuration = 170 } = params;

  return {
    duration: isOut ? outDuration : inDuration,
    easing: cubicOut,
    css: (t) => {
      const blurPx = (blur * t).toFixed(2);
      return `opacity: ${t}; backdrop-filter: blur(${blurPx}px); -webkit-backdrop-filter: blur(${blurPx}px);`;
    },
  };
}

export interface DialogContentParams {
  mobileSheet?: boolean;
  inDuration?: number;
  outDuration?: number;
}

let sakugaBehindTimer: ReturnType<typeof setTimeout> | null = null;

function restoreSakugaFxLayer(): void {
  if (sakugaBehindTimer !== null) {
    clearTimeout(sakugaBehindTimer);
    sakugaBehindTimer = null;
  }
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('sakuga-fx-behind-modal');
  }
}

function tuckSakugaFxBehindModal(node: Element): void {
  if (typeof document === 'undefined') return;
  if (sakugaBehindTimer !== null) {
    clearTimeout(sakugaBehindTimer);
  }
  document.documentElement.classList.add('sakuga-fx-behind-modal');

  const release = () => {
    node.removeEventListener('pointerdown', release, true);
    node.removeEventListener('keydown', release, true);
    restoreSakugaFxLayer();
  };

  node.addEventListener('pointerdown', release, { capture: true, once: true });
  node.addEventListener('keydown', release, { capture: true, once: true });
  sakugaBehindTimer = setTimeout(release, 560);
}

/**
 * Refined shadcn/ui DialogContent transition:
 * - Desktop: gentle scale (0.94 -> 1) + upward glide (18px -> 0) + crisp opacity ramp.
 * - Mobile sheet: smooth bottom-sheet slide (56px -> 0) + opacity.
 * - Exit: faster, tighter dismissal so closing feels responsive and clean.
 */
export function dialogContent(
  node: Element,
  params: DialogContentParams = {},
  options?: { direction?: 'in' | 'out' | 'both' },
): TransitionConfig {
  if (prefersReducedMotion.current) {
    return { duration: 0 };
  }

  const isOut = options?.direction === 'out';
  if (!isOut) {
    tuckSakugaFxBehindModal(node);
  }
  const { mobileSheet = false } = params;
  const isMobile =
    mobileSheet && typeof window !== 'undefined' && window.innerWidth < 768;

  if (isMobile) {
    const duration = isOut
      ? (params.outDuration ?? 190)
      : (params.inDuration ?? 320);

    return {
      duration,
      easing: isOut ? cubicOut : expoOut,
      css: (t, u) => {
        const opacity = isOut ? t : Math.min(1, t * 1.6);
        const y = u * (isOut ? 40 : 56);
        return `opacity: ${opacity}; transform: translate3d(0, ${y.toFixed(2)}px, 0); will-change: transform, opacity;`;
      },
    };
  }

  const duration = isOut
    ? (params.outDuration ?? 180)
    : (params.inDuration ?? 300);

  return {
    duration,
    easing: isOut ? cubicOut : expoOut,
    css: (t, u) => {
      const opacity = isOut ? t : Math.min(1, t * 1.5);
      const startScale = isOut ? 0.96 : 0.94;
      const scale = startScale + (1 - startScale) * t;
      const y = u * (isOut ? 10 : 18);
      return `opacity: ${opacity}; transform: translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)}); will-change: transform, opacity;`;
    },
  };
}

export interface DialogSectionParams {
  delay?: number;
  duration?: number;
  y?: number;
}

/**
 * Subtle staggered reveal for inner modal content so large dialogs settle with layered depth.
 */
export function dialogSection(
  _node: Element,
  params: DialogSectionParams = {},
  options?: { direction?: 'in' | 'out' | 'both' },
): TransitionConfig {
  if (prefersReducedMotion.current || options?.direction === 'out') {
    return { duration: 0 };
  }

  const { delay = 55, duration = 260, y = 8 } = params;

  return {
    delay,
    duration,
    easing: expoOut,
    css: (t, u) =>
      `opacity: ${Math.min(1, t * 1.35)}; transform: translate3d(0, ${(u * y).toFixed(2)}px, 0);`,
  };
}
