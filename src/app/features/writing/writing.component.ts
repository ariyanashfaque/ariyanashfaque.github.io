import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { SectionWrapperComponent } from '../../shared/components/section-wrapper/section-wrapper.component';
import { ScrollRevealDirective } from '../../shared/components/scroll-reveal/scroll-reveal.directive';
import { WRITING, WritingItem } from '../../data/portfolio';

@Component({
  selector: 'app-writing',
  standalone: true,
  imports: [CommonModule, MatChipsModule, MatIconModule, SectionWrapperComponent, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-section-wrapper sectionId="writing" label="06 / Writing & Research" title="Articles & research">
      <div class="writing-grid">
        <div
          class="writing-card"
          *ngFor="let article of articles; let i = index"
          appScrollReveal
          revealClass="reveal"
          [class]="'reveal-delay-' + (i + 1)"
        >
          <div class="writing-number mono">{{ (i + 1).toString().padStart(2, '0') }}</div>
          <div class="writing-body">
            <h3 class="writing-title">{{ article.title }}</h3>
            <p class="writing-summary">{{ article.summary }}</p>
            <div class="writing-footer">
              <mat-chip-set>
                <mat-chip *ngFor="let tag of article.tags">{{ tag }}</mat-chip>
              </mat-chip-set>
              <a *ngIf="article.url" [href]="article.url" target="_blank" rel="noopener"
                 class="writing-link">
                Read <mat-icon>arrow_forward</mat-icon>
              </a>
              <span *ngIf="!article.url" class="writing-coming-soon mono">Coming soon</span>
            </div>
          </div>
        </div>
      </div>
    </app-section-wrapper>
  `,
  styleUrls: ['./writing.component.scss'],
})
export class WritingComponent {
  readonly articles: WritingItem[] = WRITING;
}
