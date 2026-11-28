import { Component, signal } from '@angular/core';
import { RESUME_DATA } from '../../data/resume-data';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly data = RESUME_DATA;
  readonly info = RESUME_DATA.personalInfo;
  readonly copied = signal(false);
  readonly year = new Date().getFullYear();

  copyEmail(event: Event): void {
    const button = event.currentTarget as HTMLElement;
    const done = () => {
      this.copied.set(true);
      button.classList.add('is-copied');
      setTimeout(() => {
        this.copied.set(false);
        button.classList.remove('is-copied');
      }, 2000);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(this.info.email).then(done).catch(() => this.legacyCopy(done));
    } else {
      this.legacyCopy(done);
    }
  }

  private legacyCopy(done: () => void): void {
    const field = document.createElement('textarea');
    field.value = this.info.email;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    document.body.removeChild(field);
    done();
  }
}
