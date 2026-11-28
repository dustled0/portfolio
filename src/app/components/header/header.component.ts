import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { RESUME_DATA } from '../../data/resume-data';

type Theme = 'light' | 'dark';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {
  readonly data = RESUME_DATA;
  readonly scrolled = signal(false);
  readonly progress = signal(0);
  readonly menuOpen = signal(false);
  readonly theme = signal<Theme>('light');

  private scrollQueued = false;

  ngOnInit(): void {
    const saved = localStorage.getItem('theme') as Theme | null;
    const prefersDark =
      typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;
    this.applyTheme(saved ?? (prefersDark ? 'dark' : 'light'));
    this.updateProgress();
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  toggleTheme(): void {
    this.applyTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  toggleMenu(): void {
    const next = !this.menuOpen();
    this.menuOpen.set(next);
    document.body.style.overflow = next ? 'hidden' : '';
  }

  closeMenu(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      document.body.style.overflow = '';
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.scrollQueued) {
      return;
    }
    this.scrollQueued = true;
    requestAnimationFrame(() => {
      this.updateProgress();
      this.scrollQueued = false;
    });
  }

  private updateProgress(): void {
    const top = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    this.scrolled.set(top > 12);
    this.progress.set(height > 0 ? Math.min(1, top / height) : 0);
  }

  private applyTheme(theme: Theme): void {
    this.theme.set(theme);
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#100f0c' : '#fbf8f1');
    localStorage.setItem('theme', theme);
  }
}
