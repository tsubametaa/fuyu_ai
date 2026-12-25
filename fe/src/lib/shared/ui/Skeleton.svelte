<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    class?: string;
  }

  let { class: className = '', ...restProps }: Props = $props();
</script>

<div
  data-slot="skeleton"
  aria-hidden="true"
  class="animate-pulse rounded-lg bg-[var(--skeleton)] motion-reduce:animate-none {className}"
  {...restProps}
></div>
