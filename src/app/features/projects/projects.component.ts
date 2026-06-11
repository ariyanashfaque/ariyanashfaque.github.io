import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { SectionWrapperComponent } from '../../shared/components/section-wrapper/section-wrapper.component';
import { ScrollRevealDirective } from '../../shared/components/scroll-reveal/scroll-reveal.directive';
import { PROJECTS, Project } from '../../data/portfolio';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, MatChipsModule, MatIconModule, SectionWrapperComponent, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-section-wrapper sectionId="projects" label="03 / Projects" title="Things I've built">

      <!-- Tier 1: Flagship — full-width hero card -->
      <div class="tier-1" *ngFor="let p of tier1" appScrollReveal revealClass="reveal">
        <div class="project-flagship">
          <div class="flagship-header">
            <div class="flagship-meta">
              <span class="project-client mono">{{ p.client }}</span>
              <h3 class="flagship-name">{{ p.name }}</h3>
              <span class="project-period mono">{{ p.period }}</span>
            </div>
            <div class="flagship-stats">
              <div class="stat-item" *ngFor="let s of p.stats">
                <span class="stat-value">{{ s.value }}</span>
                <span class="stat-label mono">{{ s.label }}</span>
              </div>
            </div>
          </div>

          <p class="project-desc flagship-desc">{{ p.description }}</p>

          <ul class="project-highlights">
            <li *ngFor="let h of p.highlights">{{ h }}</li>
          </ul>

          <div class="flagship-footer">
            <mat-chip-set>
              <mat-chip *ngFor="let tag of p.tags">{{ tag }}</mat-chip>
            </mat-chip-set>
            <div class="flagship-links" *ngIf="p.links?.length">
              <a *ngFor="let l of p.links" [href]="l.url" target="_blank" rel="noopener" class="btn-outline">
                {{ l.label }} <mat-icon>open_in_new</mat-icon>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Tier 2: Secondary — side by side -->
      <div class="tier-2-grid" appScrollReveal revealClass="reveal" style="transition-delay:100ms">
        <div class="project-secondary" *ngFor="let p of tier2">
          <div class="secondary-header">
            <div class="project-icon"><mat-icon>code</mat-icon></div>
            <div>
              <span class="project-client mono">{{ p.client }}</span>
              <h4 class="secondary-name">{{ p.name }}</h4>
              <span class="project-period mono">{{ p.period }}</span>
            </div>
          </div>
          <p class="project-desc">{{ p.description }}</p>
          <ul class="project-highlights secondary-highlights">
            <li *ngFor="let h of p.highlights">{{ h }}</li>
          </ul>
          <mat-chip-set class="secondary-chips">
            <mat-chip *ngFor="let tag of p.tags">{{ tag }}</mat-chip>
          </mat-chip-set>
        </div>
      </div>

      <!-- Tier 3: Research — compact horizontal -->
      <div class="tier-3" appScrollReveal revealClass="reveal" style="transition-delay:200ms">
        <div class="project-research" *ngFor="let p of tier3">
          <div class="research-badge">
            <mat-icon>science</mat-icon>
            <span class="mono">Research</span>
          </div>
          <div class="research-body">
            <h4 class="research-name">{{ p.name }}</h4>
            <p class="research-desc">{{ p.description }}</p>
            <mat-chip-set>
              <mat-chip *ngFor="let tag of p.tags">{{ tag }}</mat-chip>
            </mat-chip-set>
          </div>
          <span class="research-year mono">{{ p.period }}</span>
        </div>
      </div>

    </app-section-wrapper>
  `,
  styleUrls: ['./projects.component.scss'],
})
export class ProjectsComponent {
  readonly tier1 = PROJECTS.filter(p => p.tier === 1);
  readonly tier2 = PROJECTS.filter(p => p.tier === 2);
  readonly tier3 = PROJECTS.filter(p => p.tier === 3);
}
