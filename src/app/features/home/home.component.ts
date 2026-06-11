import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { AboutComponent } from '../about/about.component';
import { ExperienceComponent } from '../experience/experience.component';
import { ProjectsComponent } from '../projects/projects.component';
import { EducationComponent } from '../education/education.component';
import { WritingComponent } from '../writing/writing.component';
import { ContactComponent } from '../contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    ProjectsComponent,
    EducationComponent,
    WritingComponent,
    ContactComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />

    @defer (on viewport) {
      <app-about />
    } @placeholder {
      <div style="min-height:100px"></div>
    }

    @defer (on viewport) {
      <app-experience />
    } @placeholder {
      <div style="min-height:100px"></div>
    }

    @defer (on viewport) {
      <app-projects />
    } @placeholder {
      <div style="min-height:100px"></div>
    }

    @defer (on viewport) {
      <app-education />
    } @placeholder {
      <div style="min-height:100px"></div>
    }

    @defer (on viewport) {
      <app-writing />
    } @placeholder {
      <div style="min-height:100px"></div>
    }

    @defer (on viewport) {
      <app-contact />
    } @placeholder {
      <div style="min-height:100px"></div>
    }
  `,
})
export class HomeComponent {}
