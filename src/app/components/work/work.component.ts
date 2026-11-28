import { Component } from '@angular/core';
import { RESUME_DATA } from '../../data/resume-data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './work.component.html',
  styleUrl: './work.component.scss',
})
export class WorkComponent {
  readonly data = RESUME_DATA;
  readonly featured = RESUME_DATA.work.filter((w) => w.featured);
  readonly other = RESUME_DATA.work.filter((w) => !w.featured);
}
