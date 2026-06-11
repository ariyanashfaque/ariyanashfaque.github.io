import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-wrapper',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section [id]="sectionId" class="section-outer" [class]="extraClass">
      <div class="section">
        <div class="section-header" *ngIf="label || title">
          <p class="section-label" *ngIf="label">{{ label }}</p>
          <h2 *ngIf="title">{{ title }}</h2>
        </div>
        <ng-content />
      </div>
    </section>
  `,
  styles: [`
    .section-outer {
      position: relative;
      border-bottom: 1px solid var(--clr-border);
    }
    .section-header {
      margin-bottom: clamp(40px, 6vw, 64px);
    }
    h2 {
      margin-top: 8px;
    }
  `],
})
export class SectionWrapperComponent {
  @Input() sectionId = '';
  @Input() label = '';
  @Input() title = '';
  @Input() extraClass = '';
}
