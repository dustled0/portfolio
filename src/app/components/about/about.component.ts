import { Component } from '@angular/core';
import { RESUME_DATA } from '../../data/resume-data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly data = RESUME_DATA;
  readonly info = RESUME_DATA.personalInfo;
}
