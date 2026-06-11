import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionWrapperComponent } from '../../shared/components/section-wrapper/section-wrapper.component';
import { ScrollRevealDirective } from '../../shared/components/scroll-reveal/scroll-reveal.directive';
import { EXPERIENCE, ExperienceItem } from '../../data/portfolio';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, SectionWrapperComponent, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-section-wrapper sectionId="experience" label="02 / Experience" title="Where I've worked">
      <div class="exp-stack">
        <div
          class="exp-card"
          *ngFor="let item of experience; let i = index"
          appScrollReveal
          revealClass="reveal"
        >
          <div class="exp-card-inner">
            <div class="exp-top">
              <div class="exp-left">
                <span class="exp-company mono">{{ item.company }}</span>
                <h3 class="exp-role">{{ item.role }}</h3>
                <span class="exp-period mono" *ngIf="item.type">
                  {{ item.period }} · {{ item.type }}
                </span>
                <span class="exp-period mono" *ngIf="!item.type">{{ item.period }}</span>
              </div>
              <div class="exp-right">
                <span class="exp-index mono">{{ (i + 1).toString().padStart(2, '0') }}</span>
                <span class="exp-location">{{ item.location }}</span>
              </div>
            </div>

            <ul class="exp-highlights">
              <li *ngFor="let h of item.highlights">{{ h }}</li>
            </ul>
          </div>
        </div>
      </div>
    </app-section-wrapper>
  `,
  styleUrls: ['./experience.component.scss'],
})
export class ExperienceComponent {
  readonly experience: ExperienceItem[] = EXPERIENCE;
}
