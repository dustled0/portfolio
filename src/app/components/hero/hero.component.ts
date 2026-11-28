import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RESUME_DATA } from '../../data/resume-data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly data = RESUME_DATA;
  readonly info = RESUME_DATA.personalInfo;
  readonly clock = signal('');

  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    const tick = () => {
      this.clock.set(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Manila',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };
    tick();
    this.timer = setInterval(tick, 30000);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
}
