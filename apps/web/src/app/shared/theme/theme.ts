import { computed, DOCUMENT, inject, Service, signal } from '@angular/core';

export type ThemeName = 'light' | 'dark';

const STORAGE_KEY = 'theme';

// Light / dark theme (design system: "Tema oscuro"). The inline script in index.html sets data-theme on <html>
// before Angular starts (saved choice, or the system's), so the light theme never flashes; this service starts
// from that attribute and is the only one that changes it afterwards.
// Components don't ask for the theme: their colors come from the tokens. The exception are the charts (AG Charts
// draws on canvas): they read the tokens with getComputedStyle when theme() changes.
@Service()
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  private readonly currentTheme = signal<ThemeName>(
    this.document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
  );

  readonly theme = this.currentTheme.asReadonly();
  readonly isDark = computed(() => this.currentTheme() === 'dark');

  toggle() {
    this.setTheme(this.isDark() ? 'light' : 'dark');
  }

  setTheme(theme: ThemeName) {
    this.currentTheme.set(theme);
    this.document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Blocked storage: the theme still changes, it just isn't remembered.
    }
  }
}
