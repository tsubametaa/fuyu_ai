import type { HTMLAttributes } from 'svelte/elements';
import type { SubdomainSite } from '$lib/shared/config/subdomains';

export interface SakugaSelectChangeDetail {
  value: string;
}

export interface SakugaSelectElement extends HTMLElement {
  value: string;
  open?: boolean;
  close?: (withFx?: boolean) => void;
}

export interface SakugaButtonElement extends HTMLElement {
  disabled: boolean;
  readonly primary: boolean;
  done: (hold?: number) => void;
  impact?: () => void;
}

export interface SakugaTabsChangeDetail {
  index: number;
  value: string;
  label: string;
}

export interface SakugaTabsElement extends HTMLElement {
  selected: number;
  readonly value: string;
}

export interface SakugaInputElement extends HTMLElement {
  value: string;
  disabled: boolean;
}

export interface SakugaSpring {
  x: number;
  v: number;
  to: number;
  step: (dt: number) => number;
}

export interface SakugaSquashy {
  s: SakugaSpring;
  pop: SakugaSpring;
  tilt: SakugaSpring;
  step: (dt: number) => void;
}

export interface SakugaFXApi {
  readonly version: number;
  readonly calm: boolean;
  readonly P: Record<string, string | string[]>;
  at: (
    el: Element,
    fx?: number,
    fy?: number,
  ) => { x: number; y: number; w: number; h: number };
  later: (ms: number, fn: () => void) => void;
  add: (
    life: number,
    draw: (k: number, t: number, dt: number) => void,
  ) => { dead?: boolean };
  squashy: (
    el: HTMLElement,
    opts?: { low?: number; k?: number; d?: number; wide?: number },
  ) => SakugaSquashy;
  animeBolt: (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    opts?: { width?: number; color?: 'lav' | 'pink'; life?: number },
  ) => void;
  pebble: (
    x: number,
    y: number,
    opts?: { size?: number; vy?: number; life?: number; drift?: number },
  ) => void;
  lines: (
    x: number,
    y: number,
    opts?: {
      n?: number;
      dir?: number;
      len?: number;
      spread?: number;
      life?: number;
      col?: string;
    },
  ) => void;
  ticks: (
    x: number,
    y: number,
    opts?: {
      n?: number;
      r?: number;
      len?: number;
      dir?: number;
      life?: number;
      fan?: number;
      col?: string;
    },
  ) => void;
  puff: (
    x: number,
    y: number,
    opts?: {
      n?: number;
      size?: number;
      vx?: number;
      vy?: number;
      life?: number;
    },
  ) => void;
  ring: (
    x: number,
    y: number,
    opts?: { rx?: number; ry?: number; life?: number; w?: number },
  ) => void;
  kira: (
    x: number,
    y: number,
    opts?: { r?: number; life?: number; col?: string; edge?: string },
  ) => void;
  wob: (
    x: number,
    y: number,
    opts?: { dir?: number; r?: number; life?: number },
  ) => void;
  sfx: (
    name: string,
    x: number,
    y: number,
    opts?: {
      size?: number;
      rot?: number;
      life?: number;
      col?: string;
      edge?: string;
      dots?: boolean;
    },
  ) => void;
  hollow: () => { col: string; edge: string };
}

declare global {
  namespace App {
    // interface Error {}
    interface Locals {
      site: SubdomainSite | null;
    }
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
  }

  interface Window {
    SakugaFX?: SakugaFXApi;
  }

  interface HTMLElementTagNameMap {
    'sakuga-select': SakugaSelectElement;
    'sakuga-button': SakugaButtonElement;
    'sakuga-tabs': SakugaTabsElement;
    'sakuga-input': SakugaInputElement;
  }
}

declare module 'svelte/elements' {
  interface SvelteHTMLElements {
    'sakuga-select': HTMLAttributes<SakugaSelectElement> & {
      name?: string;
      value?: string;
      placeholder?: string;
      onchange?: (event: CustomEvent<SakugaSelectChangeDetail>) => void;
    };
    'sakuga-button': HTMLAttributes<SakugaButtonElement> & {
      variant?: 'primary' | 'secondary';
      type?: 'button' | 'submit' | 'reset';
      disabled?: boolean;
    };
    'sakuga-tabs': HTMLAttributes<SakugaTabsElement> & {
      label?: string;
      selected?: number | string;
      onchange?: (event: CustomEvent<SakugaTabsChangeDetail>) => void;
    };
    'sakuga-input': HTMLAttributes<SakugaInputElement> & {
      name?: string;
      type?: 'text' | 'email' | 'search' | 'url' | 'tel' | 'password';
      value?: string;
      placeholder?: string;
      label?: string;
      autocomplete?: string;
      disabled?: boolean;
    };
  }
}

export {};
