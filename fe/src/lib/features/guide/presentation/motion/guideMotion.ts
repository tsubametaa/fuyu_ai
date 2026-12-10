import { prefersReducedMotion } from 'svelte/motion';
import { cubicOut } from 'svelte/easing';
import { crossfade, type TransitionConfig } from 'svelte/transition';

// Underdamped spring curve matching Framer Motion's crisp spring settle (stiffness ~380, damping ~28).
export function springOut(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.exp(-6.5 * t) * Math.cos(t * Math.PI * 1.35);
}

export interface SpringPopParams {
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  startScale?: number;
}

export function springPop(
  _node: Element,
  params: SpringPopParams = {},
  options?: { direction?: 'in' | 'out' | 'both' },
): TransitionConfig {
  if (prefersReducedMotion.current) {
    return { duration: 0 };
  }

  const isOut = options?.direction === 'out';
  const {
    delay = 0,
    duration = isOut ? 140 : 320,
    y = 10,
    x = 0,
    startScale = 0.96,
  } = params;

  const easing = isOut ? cubicOut : springOut;

  return {
    delay: isOut ? 0 : delay,
    duration,
    easing,
    css: (t, u) => {
      const opacity = Math.min(1, t * 1.35);
      const scale = startScale + (1 - startScale) * t;
      const tx = u * x;
      const ty = u * y;
      return `opacity: ${opacity}; transform: translate3d(${tx}px, ${ty}px, 0) scale(${scale});`;
    },
  };
}

export function modalSpring(
  _node: Element,
  _params: Record<string, never> = {},
  options?: { direction?: 'in' | 'out' | 'both' },
): TransitionConfig {
  if (prefersReducedMotion.current) {
    return { duration: 0 };
  }

  const isOut = options?.direction === 'out';
  const isMobile =
    typeof window !== 'undefined' && window.innerWidth < 768;

  if (isMobile) {
    return {
      duration: isOut ? 170 : 340,
      easing: isOut ? cubicOut : springOut,
      css: (t, u) =>
        `opacity: ${Math.min(1, t * 1.4)}; transform: translate3d(0, ${u * 44}px, 0);`,
    };
  }

  return {
    duration: isOut ? 150 : 360,
    easing: isOut ? cubicOut : springOut,
    css: (t, u) => {
      const scale = 0.94 + 0.06 * t;
      return `opacity: ${Math.min(1, t * 1.4)}; transform: translate3d(0, ${u * 14}px, 0) scale(${scale});`;
    },
  };
}

export function createSlidingIndicator() {
  return crossfade({
    duration: (distance) =>
      prefersReducedMotion.current
        ? 0
        : Math.max(200, Math.min(340, Math.sqrt(distance) * 22)),
    easing: springOut,
    fallback() {
      return {
        duration: prefersReducedMotion.current ? 0 : 160,
        easing: cubicOut,
        css: (t) => `opacity: ${t};`,
      };
    },
  });
}
