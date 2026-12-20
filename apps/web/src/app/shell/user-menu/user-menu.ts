import { Component, inject, signal, computed } from '@angular/core';
import { AuthService } from '../../auth/auth';
import { Router } from '@angular/router';
import { IconRenderer } from '../../shared/icon-renderer/icon-renderer';
import { ThemeService } from '../../shared/theme/theme';

@Component({
  selector: 'app-user-menu',
  imports: [IconRenderer],
  templateUrl: './user-menu.html',
  styleUrl: './user-menu.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'isOpen.set(false)',
  },
})
export class UserMenu {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly themeService = inject(ThemeService);

  currentUser = this.authService.currentUser;

  isOpen = signal<boolean>(false);

  signOutPressed = signal<boolean>(false);

  userInitials = computed(() => {
    if (!this.currentUser()) return;
    const name = this.currentUser()?.name?.trim();
    if (!name) return false;
    if (name.split(/\s+/).length - 1 === 1) {
      const nameArray = name.split(/\s+/);
      const firstLetter = nameArray[0].slice(0, 1).toUpperCase();
      const secondLetter = nameArray[1].slice(0, 1).toUpperCase();
      return firstLetter + secondLetter;
    } else {
      const onlyLetter = name.split(/\s+/)[0].slice(0, 1).toUpperCase();
      return onlyLetter;
    }
  });

  pictureUrl = computed(() => this.currentUser()?.picture ?? null);

  hasName = computed(() => !!this.currentUser()?.name);

  toggle() {
    this.isOpen.update((value) => !value);
  }

  // Dark mode switch (here "for now"); the state lives in ThemeService.
  isDark = this.themeService.isDark;

  toggleTheme() {
    this.themeService.toggle();
  }

  async signOut(): Promise<void> {
    try {
      this.signOutPressed.set(true);
      await this.authService.logout();
    } catch (error) {
      console.error(error);
    } finally {
      this.signOutPressed.set(false);
      void this.router.navigateByUrl('/login');
    }
  }

  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('app-user-menu')) this.isOpen.set(false);
  }
}
