import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { SectionWrapperComponent } from '../../shared/components/section-wrapper/section-wrapper.component';
import { ScrollRevealDirective } from '../../shared/components/scroll-reveal/scroll-reveal.directive';
import { PERSONAL } from '../../data/portfolio';

interface SocialIcon {
  label: string;
  url: string;
  svgContent: SafeHtml;
  sub?: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, SectionWrapperComponent, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-section-wrapper sectionId="contact" label="07 / Contact" title="Let's talk">
      <div class="contact-layout">

        <div class="contact-left" appScrollReveal revealClass="reveal-left">
          <p class="contact-intro">{{ personal.contactCloser }}</p>
          <p class="contact-cta-label mono">Drop me a line</p>
          <a [href]="'mailto:' + personal.email" class="btn-primary contact-email-btn">
            <mat-icon>email</mat-icon>
            {{ personal.email }}
          </a>
        </div>

        <div class="contact-right" appScrollReveal revealClass="reveal-right">
          <p class="mono contact-social-label">Find me on</p>
          <div class="social-links">
            <a
              *ngFor="let social of socials"
              [href]="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="social-link"
              [attr.aria-label]="social.label"
            >
              <span class="social-icon" [innerHTML]="social.svgContent"></span>
              <span class="social-label">{{ social.label }}</span>
              <mat-icon class="social-arrow">arrow_outward</mat-icon>
            </a>
          </div>
        </div>

      </div>

    </app-section-wrapper>
  `,
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
  readonly personal = PERSONAL;
  private sanitizer = inject(DomSanitizer);

  private safe(svg: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }

  readonly socials: SocialIcon[] = [
    {
      label: 'LinkedIn',
      sub: 'ariyan-ashfaque',
      url: 'https://www.linkedin.com/in/ariyan-ashfaque/',
      svgContent: this.safe(`<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`),
    },
    {
      label: 'GitHub',
      sub: 'ariyanashfaque',
      url: 'https://github.com/ariyanashfaque',
      svgContent: this.safe(`<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`),
    },
    {
      label: 'Stack Overflow',
      sub: 'Angular · Ionic · RxJS · NgRx',
      url: 'https://stackoverflow.com/users/11912821/ariyan-ashfaque-mostafa',
      svgContent: this.safe(`<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M18.986 21.865v-6.404h2.134V24H1.844v-8.539h2.13v6.404h15.012zM6.111 19.731H16.85v-2.137H6.111v2.137zm.259-4.852l10.48 2.189.451-2.07-10.478-2.187-.453 2.068zm1.359-5.056l9.705 4.53.903-1.95-9.706-4.53-.902 1.95zm2.715-4.785l8.217 6.855 1.359-1.62-8.216-6.853-1.36 1.618zM15.751 0l-1.746 1.294 6.405 8.604 1.746-1.294L15.751 0z"/></svg>`),
    },
  ];
}
