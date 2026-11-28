import { Component } from '@angular/core';
import { RESUME_DATA } from '../../data/resume-data';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  readonly data = RESUME_DATA;
  readonly groups = RESUME_DATA.skills;
}
