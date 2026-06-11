import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { SectionWrapperComponent } from '../../shared/components/section-wrapper/section-wrapper.component';
import { ScrollRevealDirective } from '../../shared/components/scroll-reveal/scroll-reveal.directive';
import { PERSONAL, SKILLS, SKILL_CATEGORIES } from '../../data/portfolio';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, MatChipsModule, SectionWrapperComponent, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-section-wrapper sectionId="about" label="01 / About" title="Who I am">
      <div class="about-grid">
        <div class="about-text" appScrollReveal revealClass="reveal-left">
          <p class="about-narrative">{{ personal.about }}</p>

          <!-- Signature skill callout -->
          <div class="signature-callout">
            <div class="callout-label mono">{{ personal.signatureSkill.label }}</div>
            <ul class="callout-points">
              <li *ngFor="let pt of personal.signatureSkill.points">{{ pt }}</li>
            </ul>
          </div>

          <div class="about-meta">
            <div class="meta-item">
              <span class="mono">location</span>
              <span>{{ personal.location }}</span>
            </div>
            <div class="meta-item">
              <span class="mono">email</span>
              <a [href]="'mailto:' + personal.email">{{ personal.email }}</a>
            </div>
          </div>
        </div>

        <div class="about-skills" appScrollReveal revealClass="reveal-right">
          <div class="skills-group" *ngFor="let cat of categories">
            <p class="skills-cat mono">{{ cat }}</p>
            <mat-chip-set>
              <mat-chip *ngFor="let skill of getSkills(cat)">{{ skill.label }}</mat-chip>
            </mat-chip-set>
          </div>
        </div>
      </div>
    </app-section-wrapper>
  `,
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent {
  readonly personal = PERSONAL;
  readonly categories = SKILL_CATEGORIES;

  getSkills(cat: string) {
    return SKILLS.filter((s) => s.category === cat);
  }
}
