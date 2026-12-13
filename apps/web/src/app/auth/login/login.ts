import { AuthService } from '../auth';
import {
  Component,
  inject,
  viewChild,
  ElementRef,
  signal,
  afterNextRender,
  Injector,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';
import { environment } from '../../../environments/environment';

interface EmailSignInModel {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login',
  imports: [IconRenderer, FormField, NgOptimizedImage],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);

  // Both views (sign-in options and the email form) stay in the DOM and are toggled with [hidden]:
  // the Google button is rendered once into its div, and both focus targets always exist.
  googleButton = viewChild.required<ElementRef<HTMLElement>>('googleButton');
  private readonly emailOptionButton = viewChild.required<ElementRef<HTMLButtonElement>>('emailOptionButton');
  private readonly emailInput = viewChild.required<ElementRef<HTMLInputElement>>('emailInput');

  // Google sign-in state.
  isLoading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  // Email sign-in state.
  showEmailForm = signal(false);
  showPassword = signal(false);
  emailFormError = signal<string | null>(null);

  private readonly emailModel = signal<EmailSignInModel>({ email: '', password: '' });
  emailForm = form(this.emailModel, (f) => {
    required(f.email, { message: 'Enter your email.' });
    email(f.email, { message: 'Enter a valid email address.' });
    required(f.password, { message: 'Enter your password.' });
  });

  constructor() {
    afterNextRender(() => this.waitForGoogle());
  }

  //--------------- GOOGLE ---------------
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

    // GIS only allows its own rendered button for this flow (no custom-styled button), so it is configured
    // to match the design: filled blue, "Continue with Google", 40px high like the app's controls.
    google.accounts.id.renderButton(this.googleButton().nativeElement, {
      type: 'standard',
      theme: 'filled_blue',
      size: 'large',
      text: 'continue_with',
      shape: 'rectangular',
      logo_alignment: 'left',
      width: 232,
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
  //--------------- GOOGLE ---------------

  //--------------- EMAIL ---------------
  openEmailForm(): void {
    this.showEmailForm.set(true);
    // Wait until [hidden] is removed: a hidden input can't take focus.
    afterNextRender(() => this.emailInput().nativeElement.focus(), { injector: this.injector });
  }

  backToOptions(): void {
    this.showEmailForm.set(false);
    this.emailFormError.set(null);
    this.showPassword.set(false);
    afterNextRender(() => this.emailOptionButton().nativeElement.focus(), { injector: this.injector });
  }

  togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  async onSubmitEmail(event: Event): Promise<void> {
    event.preventDefault();
    // submit() sets submitting() while the action runs; ignore Enter/clicks until it finishes.
    if (this.emailForm().submitting()) return;
    this.emailFormError.set(null);

    // submit() marks every field as touched (so their errors show) and runs the action only if the form is valid.
    // The entered values are kept on error.
    await submit(this.emailForm, async () => {
      // Integration point (Feature O.5, local accounts): the API has no email/password sign-in yet.
      // When it exists: await this.authService.loginWithEmail(this.emailModel()), then navigateByUrl('/'),
      // and map 401 -> "Incorrect email or password." here.
      this.emailFormError.set(
        "Email sign-in isn't available yet. Use Continue with Google for now.",
      );
      return undefined;
    });
  }
  //--------------- EMAIL ---------------
}
