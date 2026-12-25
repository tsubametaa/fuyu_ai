<script lang="ts">
  import { Brain } from '@lucide/svelte';

  type SakugaFXApi = NonNullable<Window['SakugaFX']>;
  type SakugaSquashy = ReturnType<SakugaFXApi['squashy']>;

  interface Props {
    active?: boolean;
    disabled?: boolean;
    ontoggle?: () => void;
  }

  let { active = false, disabled = false, ontoggle }: Props = $props();

  let buttonEl = $state<HTMLButtonElement | null>(null);
  let sq: SakugaSquashy | null = null;
  let seq = 0;

  function getFx(): SakugaFXApi | null {
    if (typeof window === 'undefined') return null;
    return window.SakugaFX ?? null;
  }

  function stepSpringFor(fx: SakugaFXApi, durationSec: number) {
    if (!sq || !buttonEl || fx.calm) return;
    const localSq = sq;
    const el = buttonEl;
    const token = seq;
    fx.add(durationSec, (_k, _t, dt) => {
      if (token !== seq) return;
      localSq.step(dt);
    });
    fx.later(durationSec * 1000 + 20, () => {
      if (token === seq && el) {
        el.style.transform = '';
      }
    });
  }

  $effect(() => {
    const el = buttonEl;
    const fx = getFx();
    if (!el || !fx) return;
    sq = fx.squashy(el, { low: 0.78, wide: 0.32, k: 540, d: 15 });
    return () => {
      sq = null;
      el.style.transform = '';
    };
  });

  function handlePointerDown() {
    if (disabled || !buttonEl) return;
    const fx = getFx();
    if (!fx || fx.calm) return;
    seq += 1;
    stepSpringFor(fx, 0.35);
    const c = fx.at(buttonEl);
    fx.wob(c.x - c.w / 2 - 5, c.y, { dir: -1, r: 8, life: 0.24 });
    fx.wob(c.x + c.w / 2 + 5, c.y, { dir: 1, r: 8, life: 0.24 });
  }

  function playActivateFx(el: HTMLButtonElement) {
    const fx = getFx();
    if (!fx || fx.calm) return;
    const n = ++seq;

    if (sq) {
      sq.s.x = 0.74;
      sq.pop.x = 1.18;
      sq.tilt.x = -6;
      stepSpringFor(fx, 0.65);
    }

    // Beat 2 — Hit: Brain awakening spark (twin Kutsuna bolts framing バチッ! + wedges)
    const c = fx.at(el);
    const safeWordX = Math.max(82, Math.min(window.innerWidth - 82, c.x - 18));
    fx.animeBolt(c.x - 16, c.y - 18, c.x - 80, c.y - 64, {
      width: 11,
      color: 'lav',
      life: 0.34,
    });
    fx.animeBolt(c.x + 14, c.y - 18, c.x + 64, c.y - 64, {
      width: 9.5,
      color: 'pink',
      life: 0.32,
    });
    fx.ticks(c.x - 16, c.y - 18, {
      dir: -2.35,
      n: 3,
      r: 8,
      len: 14,
      fan: 0.44,
      life: 0.34,
    });
    fx.ticks(c.x + 18, c.y - 16, {
      dir: -0.75,
      n: 2,
      r: 8,
      len: 12,
      fan: 0.38,
      life: 0.32,
    });
    fx.sfx('bachi', safeWordX, c.y - 78, {
      size: 98,
      rot: -0.12,
      life: 0.54,
    });

    // Beat 3 — Follow-through: levitating focus pebbles + rising aura streaks as pill expands
    fx.later(140, () => {
      if (n !== seq || !el.isConnected) return;
      const p = fx.at(el);
      fx.pebble(p.x - p.w * 0.36, p.y - 14, {
        size: 6.4,
        vy: -34,
        life: 0.48,
        drift: 6,
      });
      fx.pebble(p.x + p.w * 0.32, p.y - 12, {
        size: 5.8,
        vy: -38,
        life: 0.46,
        drift: 5,
      });
      fx.pebble(p.x - 4, p.y - 22, {
        size: 5.2,
        vy: -44,
        life: 0.44,
        drift: 4,
      });
      const shade =
        typeof fx.P.shade === 'string' ? fx.P.shade : '#789d8e';
      fx.lines(p.x, p.y - 16, {
        n: 4,
        dir: -Math.PI / 2,
        len: 36,
        spread: Math.max(22, p.w * 0.42),
        life: 0.34,
        col: shade,
      });
    });

    // Beat 4 — Settle: crisp eureka glint at the pill's top-right rim
    fx.later(250, () => {
      if (n !== seq || !el.isConnected) return;
      const p = fx.at(el);
      fx.kira(p.x + p.w * 0.46, p.y - p.h * 0.44, { r: 13, life: 0.52 });
    });
  }

  function playDeactivateFx(el: HTMLButtonElement) {
    const fx = getFx();
    if (!fx || fx.calm) return;
    seq += 1;

    if (sq) {
      sq.s.x = 0.86;
      sq.pop.x = 0.94;
      sq.tilt.x = 3;
      stepSpringFor(fx, 0.42);
    }

    const c = fx.at(el);
    fx.puff(c.x, c.y - 6, { n: 4, size: 8, vx: 0, vy: -14, life: 0.36 });
    fx.ring(c.x, c.y, { rx: 22, ry: 8, life: 0.28, w: 3.5 });
  }

  function handleClick() {
    if (disabled) return;
    const activating = !active;
    const el = buttonEl;
    ontoggle?.();
    if (!el) return;
    if (activating) playActivateFx(el);
    else playDeactivateFx(el);
  }
</script>

<button
  bind:this={buttonEl}
  type="button"
  data-slot="deep-think-toggle"
  data-state={active ? 'on' : 'off'}
  aria-pressed={active}
  aria-label={active
    ? 'Deep Think aktif (Mode Terstruktur). Klik untuk matikan.'
    : 'Aktifkan Deep Think (Mode Terstruktur)'}
  title={active
    ? 'Deep Think aktif: FUWA membimbing bertahap langkah demi langkah'
    : 'Aktifkan Deep Think (Mode Terstruktur)'}
  {disabled}
  onpointerdown={handlePointerDown}
  onclick={handleClick}
  class="group relative inline-flex h-12 shrink-0 touch-manipulation select-none items-center justify-center overflow-hidden rounded-full border-2 text-xs font-extrabold transition-[background-color,border-color,box-shadow,color,padding] duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none {active
    ? 'border-line bg-mustard-soft px-4 text-ink shadow-[2.5px_2.5px_0px_var(--neo-shadow-color)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3.5px_3.5px_0px_var(--neo-shadow-color)] dark:border-mustard/80 dark:bg-mustard-soft dark:text-mustard'
    : 'w-12 border-line/35 bg-surface px-0 text-muted shadow-none hover:border-line hover:bg-surface-soft hover:text-ink hover:shadow-[1.5px_1.5px_0px_var(--neo-shadow-color)]'}"
>
  <span class="relative inline-flex shrink-0 items-center justify-center">
    <Brain
      class="h-4 w-4 transition-colors duration-200 motion-reduce:transition-none {active
        ? 'text-amber-700 dark:text-mustard'
        : 'group-hover:scale-105'}"
      aria-hidden="true"
    />
  </span>

  <!-- Mode Pill reveal: 0fr (hanya ikon) -> 1fr (ikon + Deep Think shimmer) -->
  <span
    aria-hidden={!active}
    class="grid overflow-hidden transition-[grid-template-columns,opacity,margin] duration-250 ease-out motion-reduce:transition-none {active
      ? 'ml-2 grid-cols-[1fr] opacity-100'
      : 'ml-0 grid-cols-[0fr] opacity-0'}"
  >
    <span class="min-w-0 overflow-hidden whitespace-nowrap">
      <span
        class="inline-block tracking-tight {active ? 'deep-think-shimmer' : ''}"
      >
        Deep Think
      </span>
    </span>
  </span>
</button>

<style>
  @keyframes deep-think-shimmer-sweep {
    0% {
      background-position: 120% 50%;
    }
    100% {
      background-position: -120% 50%;
    }
  }

  /* Terinspirasi utilitas shimmer shadcn-svelte dengan adaptasi Day & Night */
  .deep-think-shimmer {
    color: transparent;
    background-image: linear-gradient(
      110deg,
      #1a201c 35%,
      #b98300 50%,
      #1a201c 65%
    );
    background-size: 240% 100%;
    background-clip: text;
    -webkit-background-clip: text;
    animation: deep-think-shimmer-sweep 2.2s linear infinite;
  }

  :global(html[data-theme='dark']) .deep-think-shimmer {
    background-image: linear-gradient(
      110deg,
      #e1ad01 35%,
      #fff5cc 50%,
      #e1ad01 65%
    );
  }

  @media (prefers-reduced-motion: reduce) {
    .deep-think-shimmer {
      animation: none !important;
      color: currentColor;
      background-image: none;
    }
  }
</style>
