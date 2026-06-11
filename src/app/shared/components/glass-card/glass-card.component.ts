import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-glass-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-card-inner" [class.featured]="featured" [class.hoverable]="hoverable">
      <ng-content />
    </div>
  `,
  styles: [`
    .glass-card-inner {
      background: var(--glass-bg);
      backdrop-filter: blur(var(--glass-blur));
      -webkit-backdrop-filter: blur(var(--glass-blur));
      border: var(--glass-border);
      border-radius: var(--radius-lg);
      padding: 28px;
      transition: border-color var(--duration-med) var(--ease-out),
                  transform var(--duration-med) var(--ease-out),
                  box-shadow var(--duration-med) var(--ease-out);

      &.hoverable:hover {
        border-color: var(--clr-border-hover);
        transform: translateY(-4px);
        box-shadow: 0 16px 48px rgba(0, 0, 0, 0.3), 0 0 0 1px var(--clr-border-hover);
      }

      &.featured {
        border-color: rgba(29, 233, 182, 0.2);
        background: rgba(29, 233, 182, 0.04);
      }
    }
  `],
})
export class GlassCardComponent {
  @Input() featured = false;
  @Input() hoverable = true;
}
