import { Directive, ElementRef, Input, OnDestroy, OnInit, inject } from '@angular/core';

/**
 * Adds the `reveal` class on init and `is-visible` once the host enters the viewport.
 * Usage: <div appReveal="120"> — the value is a stagger delay in milliseconds.
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  @Input('appReveal') delay: string | number = 0;

  private readonly host = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  private safety?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    const el = this.host.nativeElement as HTMLElement;
    el.style.setProperty('--reveal-delay', `${this.delay || 0}ms`);

    if (typeof IntersectionObserver === 'undefined' || typeof window === 'undefined') {
      el.classList.add('reveal', 'is-visible');
      return;
    }

    el.classList.add('reveal');

    // Anything already in view on load is shown immediately — no empty hero on first paint.
    if (this.inViewport(el)) {
      el.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.reveal(el);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    );

    this.observer.observe(el);

    // Safety net: never leave content invisible if the observer is throttled or skipped.
    this.safety = setTimeout(() => {
      if (!el.classList.contains('is-visible') && this.inViewport(el)) {
        this.reveal(el);
      }
    }, 2500);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.safety) {
      clearTimeout(this.safety);
    }
  }

  private reveal(el: HTMLElement): void {
    el.classList.add('is-visible');
    this.observer?.disconnect();
    if (this.safety) {
      clearTimeout(this.safety);
    }
  }

  private inViewport(el: HTMLElement): boolean {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.94 && rect.bottom > 0;
  }
}
