import { getStoredToken } from '$lib/shared/api';
import type { AuthGateway } from '../../application/ports';
import type { User } from '../../domain/user';
import { apiAuthGateway } from '../../infrastructure/apiAuthGateway';

export class AuthSessionController {
  private gateway: AuthGateway;
  private initPromise: Promise<void> | null = null;

  user = $state<User | null>(null);
  loading = $state(true);
  initialized = $state(false);

  isAuthenticated = $derived(this.user !== null);

  constructor(gateway: AuthGateway = apiAuthGateway) {
    this.gateway = gateway;
  }

  async init(options: { force?: boolean } = {}): Promise<void> {
    if (!options.force && this.initialized && this.user && getStoredToken()) {
      this.loading = false;
      return;
    }

    if (this.initPromise && !options.force) {
      return this.initPromise;
    }

    this.loading = true;
    let run: Promise<void> | null = null;
    run = (async () => {
      try {
        const fetchedUser = await this.gateway.getCurrentUser();
        // Avoid overwriting a freshly authenticated user if login completed mid-flight
        if (fetchedUser || !this.initialized) {
          this.user = fetchedUser;
        }
        this.initialized = true;
      } finally {
        this.loading = false;
        if (this.initPromise === run) {
          this.initPromise = null;
        }
      }
    })();

    this.initPromise = run;
    return run;
  }

  setUser(user: User | null): void {
    this.user = user;
    this.initialized = user !== null;
    this.loading = false;
  }

  async logout(): Promise<void> {
    this.initPromise = null;
    await this.gateway.logout();
    this.user = null;
    this.initialized = false;
  }
}

export const authSessionController = new AuthSessionController();
