import { Component } from '@angular/core';
import { RESUME_DATA } from '../../data/resume-data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  readonly data = RESUME_DATA;
  readonly jobs = RESUME_DATA.experience;
}
