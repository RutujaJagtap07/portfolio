import { Component, computed, signal } from '@angular/core';
import { PROFILE } from './profile.data';

type Filter = 'All' | 'Professional' | 'Personal';
type Theme = 'light' | 'dark';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
  protected readonly filters: Filter[] = ['All', 'Professional', 'Personal'];

  protected readonly filter = signal<Filter>('All');
  protected readonly menuOpen = signal(false);
  protected readonly theme = signal<Theme>(this.initialTheme());

  protected readonly projects = computed(() => {
    const f = this.filter();
    return f === 'All' ? this.profile.projects : this.profile.projects.filter(p => p.kind === f);
  });

  protected readonly initials = this.profile.name
    .split(' ')
    .map(part => part[0])
    .join('');

  constructor() {
    this.applyTheme(this.theme());
  }

  protected toggleTheme(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.applyTheme(next);
    localStorage.setItem('theme', next);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  private initialTheme(): Theme {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private applyTheme(theme: Theme): void {
    document.documentElement.dataset['theme'] = theme;
  }
}
