import { Injectable, signal, effect } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDark = signal<boolean>(true);

  constructor() {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved) {
      this.isDark.set(saved === 'dark');
    }

    effect(() => {
      const dark = this.isDark();
      document.documentElement.classList.toggle('light-mode', !dark);
      localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
    });
  }

  toggle() {
    this.isDark.set(!this.isDark());
  }
}
