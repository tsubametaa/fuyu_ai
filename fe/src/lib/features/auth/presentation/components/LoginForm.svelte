<script lang="ts">
  import { AlertCircle, Eye, EyeOff, Loader2, LogIn } from "@lucide/svelte";
  import { cubicOut } from "svelte/easing";
  import { fly, slide } from "svelte/transition";
  import { Button, Card, Input, FuwaMark } from "$lib/shared/ui";

  interface Props {
    usernameOrEmail: string;
    password: string;
    showPassword: boolean;
    submitting: boolean;
    errorMessage?: string | null;
    fieldErrors?: { username?: string; password?: string };
    sessionExpired?: boolean;
    onusernamechange: (val: string) => void;
    onpasswordchange: (val: string) => void;
    ontoggleshowpassword: () => void;
    onsubmit: () => Promise<boolean> | boolean | void;
  }

  let {
    usernameOrEmail,
    password,
    showPassword,
    submitting,
    errorMessage = null,
    fieldErrors = {},
    sessionExpired = false,
    onusernamechange,
    onpasswordchange,
    ontoggleshowpassword,
    onsubmit,
  }: Props = $props();

  let submitBtn = $state<{ done: (hold?: number) => void } | null>(null);

  async function handleFormSubmit(e: SubmitEvent) {
    e.preventDefault();
    const ok = await onsubmit();
    if (ok) submitBtn?.done();
  }
</script>

<div
  in:fly={{ y: 16, duration: 300, easing: cubicOut }}
  class="w-full max-w-[400px]"
>
  <Card
    class="flex w-full flex-col gap-6 rounded-2xl border-2 border-line bg-surface p-6 shadow-[4px_4px_0px_var(--neo-shadow-color)]"
  >
    <!-- CardHeader (shadcn/ui pattern) -->
    <div data-slot="card-header" class="flex flex-col gap-2">
      <div class="flex items-center gap-2">
        <FuwaMark size="sm" />
        <span class="text-sm font-extrabold tracking-tight text-ink">
          FUWA <span class="text-primary">AI</span>
        </span>
      </div>
      <h1 class="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
        Masuk ke Akun
      </h1>
      <p class="text-xs leading-relaxed font-medium text-muted sm:text-[13px]">
        Masukkan nama pengguna atau NIS untuk mengakses ruang belajar FUWA AI.
      </p>
    </div>

    {#if sessionExpired}
      <div
        transition:slide={{ duration: 180, easing: cubicOut }}
        class="flex items-center gap-2 rounded-xl border-2 border-line bg-mustard/20 p-4 text-xs font-bold text-ink"
        role="alert"
      >
        <AlertCircle class="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Sesi Anda telah berakhir. Silakan masuk kembali.</span>
      </div>
    {/if}

    {#if errorMessage}
      <div
        transition:slide={{ duration: 180, easing: cubicOut }}
        class="flex items-center gap-2 rounded-xl border-2 border-danger bg-danger/10 p-4 text-xs font-bold text-danger"
        role="alert"
      >
        <AlertCircle class="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{errorMessage}</span>
      </div>
    {/if}

    <!-- CardContent: FieldGroup & Field (shadcn/ui pattern) -->
    <form class="flex flex-col gap-4" onsubmit={handleFormSubmit}>
      <div class="flex flex-col gap-2">
        <label
          for="login-username"
          class="text-xs font-bold tracking-tight text-ink"
        >
          NIS (nomor Induk Siswa)
        </label>
        <Input
          id="login-username"
          name="username"
          autocomplete="username"
          placeholder="14045"
          value={usernameOrEmail}
          error={fieldErrors.username}
          class="text-sm"
          oninput={(e) => onusernamechange(e.currentTarget.value)}
        />
      </div>

      <div class="flex flex-col gap-2">
        <label
          for="login-password"
          class="text-xs font-bold tracking-tight text-ink"
        >
          Kata sandi
        </label>
        <Input
          id="login-password"
          name="password"
          type={showPassword ? "text" : "password"}
          autocomplete="current-password"
          placeholder="Masukkan kata sandi"
          value={password}
          error={fieldErrors.password}
          class="text-sm"
          oninput={(e) => onpasswordchange(e.currentTarget.value)}
        >
          {#snippet endAddon()}
            <button
              type="button"
              data-slot="input-group-button"
              data-size="icon-sm"
              class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted shadow-none transition-colors hover:bg-surface-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus"
              aria-label={showPassword
                ? "Sembunyikan kata sandi"
                : "Tampilkan kata sandi"}
              onclick={ontoggleshowpassword}
            >
              {#if showPassword}
                <EyeOff class="h-4 w-4" aria-hidden="true" />
              {:else}
                <Eye class="h-4 w-4" aria-hidden="true" />
              {/if}
            </button>
          {/snippet}
        </Input>
      </div>

      <button
        type="submit"
        class="sr-only"
        tabindex="-1"
        aria-hidden="true"
        disabled={submitting}
      >
        Masuk
      </button>

      <Button
        bind:this={submitBtn}
        type="submit"
        variant="primary"
        disabled={submitting}
        class="mt-1 w-full"
      >
        {#if submitting}
          <Loader2 class="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>Memverifikasi…</span>
        {:else}
          <LogIn class="h-4 w-4" aria-hidden="true" />
          <span>Masuk</span>
        {/if}
      </Button>
    </form>

    <!-- CardFooter (shadcn/ui pattern) -->
    <div class="border-t border-line/20 pt-4 text-center">
      <p class="text-xs font-medium text-muted">
        Kesulitan masuk? Hubungi guru pengampu atau pengelola kelas.
      </p>
    </div>
  </Card>
</div>
