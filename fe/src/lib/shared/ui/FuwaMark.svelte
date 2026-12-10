<script lang="ts">
  type MarkSize = 'xs' | 'sm' | 'md' | 'lg';
  type MarkVariant = 'accent' | 'primary' | 'surface';

  interface Props {
    size?: MarkSize;
    variant?: MarkVariant;
    class?: string;
    ariaHidden?: boolean;
  }

  let {
    size = 'sm',
    variant = 'accent',
    class: className = '',
    ariaHidden = true,
  }: Props = $props();

  const boxSizes: Record<MarkSize, string> = {
    xs: 'h-6 w-6 rounded-md border shadow-none',
    sm: 'h-8 w-8 rounded-xl border-2 shadow-[2px_2px_0px_var(--neo-shadow-color)]',
    md: 'h-9 w-9 rounded-xl border-2 shadow-[2px_2px_0px_var(--neo-shadow-color)]',
    lg: 'h-10 w-10 rounded-xl border-2 shadow-[2.5px_2.5px_0px_var(--neo-shadow-color)]',
  };

  const iconSizes: Record<MarkSize, string> = {
    xs: 'h-3.5 w-3.5',
    sm: 'h-4.5 w-4.5',
    md: 'h-5 w-5',
    lg: 'h-5.5 w-5.5',
  };

  const variantClasses: Record<MarkVariant, string> = {
    accent: 'border-line bg-mustard text-on-mustard',
    primary: 'border-line bg-primary text-on-primary',
    surface: 'border-line bg-surface text-ink',
  };
</script>

<span
  data-slot="fuwa-mark"
  aria-hidden={ariaHidden ? 'true' : undefined}
  class="inline-flex shrink-0 items-center justify-center {boxSizes[size]} {variantClasses[variant]} {className}"
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class={iconSizes[size]}
    aria-hidden="true"
  >
    <path
      d="M12 3.5V20.5"
      stroke="currentColor"
      stroke-width="2.1"
      stroke-linecap="round"
    />
    <path
      d="M4.6 7.8L19.4 16.2"
      stroke="currentColor"
      stroke-width="2.1"
      stroke-linecap="round"
    />
    <path
      d="M19.4 7.8L4.6 16.2"
      stroke="currentColor"
      stroke-width="2.1"
      stroke-linecap="round"
    />
    <circle
      cx="12"
      cy="12"
      r="2.8"
      fill="var(--surface)"
      stroke="currentColor"
      stroke-width="1.8"
    />
  </svg>
</span>
