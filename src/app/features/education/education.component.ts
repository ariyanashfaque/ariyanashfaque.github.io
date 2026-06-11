import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { SectionWrapperComponent } from '../../shared/components/section-wrapper/section-wrapper.component';
import { GlassCardComponent } from '../../shared/components/glass-card/glass-card.component';
import { ScrollRevealDirective } from '../../shared/components/scroll-reveal/scroll-reveal.directive';
import { EDUCATION } from '../../data/portfolio';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, MatIconModule, SectionWrapperComponent, GlassCardComponent, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-section-wrapper sectionId="education" label="05 / Education" title="Academic background">
      <div class="edu-grid">
        <app-glass-card
          *ngFor="let edu of education"
          appScrollReveal
          revealClass="reveal"
        >
          <div class="edu-card">
            <div class="edu-icon">
              <mat-icon>school</mat-icon>
            </div>
            <div class="edu-body">
              <p class="edu-degree">{{ edu.degree }}</p>
              <p class="edu-institution">{{ edu.institution }}</p>
              <div class="edu-meta">
                <span class="mono">{{ edu.period }}</span>
                <span class="edu-sep">·</span>
                <span>{{ edu.location }}</span>
              </div>
            </div>
          </div>
        </app-glass-card>
      </div>
    </app-section-wrapper>
  `,
  styles: [`
    .edu-grid {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 600px;
    }

    .edu-card {
      display: flex;
      gap: 20px;
      align-items: flex-start;
    }

    .edu-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--radius-sm);
      background: var(--clr-primary-glow);
      border: 1px solid var(--clr-border);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      mat-icon { color: var(--clr-primary); }
    }

    .edu-degree {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--clr-text);
      margin-bottom: 4px;
    }

    .edu-institution {
      font-size: 0.95rem;
      color: var(--clr-primary);
      font-weight: 500;
      margin-bottom: 10px;
    }

    .edu-meta {
      display: flex;
      gap: 8px;
      align-items: center;
      font-size: 0.82rem;
      color: var(--clr-text-muted);

      .mono { color: var(--clr-text-faint); }
    }

    .edu-sep { color: var(--clr-text-faint); }
  `],
})
export class EducationComponent {
  readonly education = EDUCATION;
}
