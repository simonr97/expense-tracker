import { computed, inject, Service, signal } from '@angular/core';
import type { UserProfile } from './auth.model';
import { HttpClient } from '@angular/common/http';
import { catchError, firstValueFrom, of } from 'rxjs';
import { environment } from '../../environments/environment';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly _currentUser = signal<UserProfile | null | undefined>(undefined);

  readonly currentUser = this._currentUser.asReadonly();

  clearSession = () => this._currentUser.set(null);

  readonly isLoggedIn = computed(() => {
    return this.currentUser() != null;
  });

  // Who is signed in (the user's id, or null when nobody is). Data resources read this, not currentUser:
  // a computed only notifies when its value changes (===), so it changes when the person changes, not when
  // their profile does (name, picture). Signing out or switching accounts empties and reloads the data;
  // editing the profile doesn't.
  readonly userId = computed(() => {
    return this._currentUser()?.id ?? null;
  });

  async loginWithGoogle(credential: string): Promise<UserProfile> {
    const googleUser = await firstValueFrom(
      this.http.post<UserProfile>(`${environment.apiUrl}/auth/google`, { credential }),
    );
    this._currentUser.set(googleUser);
    return googleUser;
  }

  async logout(): Promise<void> {
    try {
      await firstValueFrom(this.http.post<void>(`${environment.apiUrl}/auth/logout`, {}));
    } finally {
      this.clearSession();
    }
  }

  async loadCurrentUser(): Promise<UserProfile | null> {
    const currentUser = await firstValueFrom(
      this.http.get<UserProfile>(`${environment.apiUrl}/auth/me`).pipe(catchError(() => of(null))),
    );
    this._currentUser.set(currentUser);
    return currentUser;
  }
}
