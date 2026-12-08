import { Auth } from './../auth';
import { Component, inject, viewChild, ElementRef, signal, afterNextRender } from '@angular/core';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [IconRenderer],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly authService = inject(Auth);
  private readonly router = inject(Router);

  googleButton = viewChild.required<ElementRef<HTMLElement>>('googleButton');

  isLoading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  private waitForGoogle(): void {
    if (typeof google !== 'undefined') {
      this.init();
      return;
    }
    document
      .getElementById('google-identity-script')
      ?.addEventListener('load', () => this.init(), { once: true });
  }

  private init(): void {
    google.accounts.id.initialize({
      client_id: environment.googleClientId,
      callback: (response) => void this.onCredentials(response.credential),
    });

    google.accounts.id.renderButton(this.googleButton().nativeElement, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      text: 'signin_with',
      shape: 'rectangular',
      locale: 'en',
    });
  }

  private async onCredentials(credential: string): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    try {
      await this.authService.loginWithGoogle(credential);
      await this.router.navigateByUrl('/');
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.status === 403) {
        this.errorMessage.set('This Google account is not allowed to use GastoPro yet.');
      } else {
        this.errorMessage.set('Sign-in failed. Please try again.');
      }
    } finally {
      this.isLoading.set(false);
    }
  }

  constructor() {
    afterNextRender(() => this.waitForGoogle());
  }
}
