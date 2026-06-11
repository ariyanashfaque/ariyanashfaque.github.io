import {
  Component, OnDestroy, ElementRef, ViewChild, AfterViewInit, ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { PERSONAL } from '../../data/portfolio';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" id="hero">
      <canvas #canvas class="hero__canvas"></canvas>

      <div class="hero__content">
        <p class="hero__overline mono">
          <span class="hero__dot"></span> Available for work
        </p>

        <h1 class="hero__name">
          <span class="hero__name-first">{{ firstName }}</span>
          <span class="hero__name-last text-primary">{{ lastName }}</span>
        </h1>

        <div class="hero__title">
          <span class="hero__title-text">{{ personal.title }}</span>
        </div>

        <p class="hero__tagline">{{ personal.tagline }}</p>

        <div class="hero__cta">
          <a href="#projects" class="btn-primary">
            View my work
            <mat-icon>arrow_downward</mat-icon>
          </a>
          <a href="#contact" class="btn-outline">Get in touch</a>
        </div>

        <div class="hero__scroll" aria-hidden="true">
          <div class="hero__scroll-line"></div>
          <span class="mono">scroll</span>
        </div>
      </div>

      <div class="hero__badge">
        <div class="badge-ring"></div>
        <div class="badge-content">
          <span class="badge-num">5<span class="badge-plus">+</span></span>
          <span class="badge-label">years<br>experience</span>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./hero.component.scss'],
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  readonly personal = PERSONAL;
  readonly firstName = PERSONAL.name.split(' ')[0];
  readonly lastName = PERSONAL.name.split(' ').slice(1).join(' ');

  private ctx!: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private animationId!: number;
  private mouseX = 0;
  private mouseY = 0;
  private resizeObserver!: ResizeObserver;

  ngAfterViewInit() {
    this.initCanvas();
    window.addEventListener('mousemove', this.onMouseMove);

    this.resizeObserver = new ResizeObserver(() => this.resizeCanvas());
    this.resizeObserver.observe(this.canvasRef.nativeElement.parentElement!);
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animationId);
    window.removeEventListener('mousemove', this.onMouseMove);
    this.resizeObserver?.disconnect();
  }

  private onMouseMove = (e: MouseEvent) => {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
  };

  private initCanvas() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.resizeCanvas();
    this.createParticles();
    this.animate();
  }

  private resizeCanvas() {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    this.createParticles();
  }

  private createParticles() {
    const canvas = this.canvasRef.nativeElement;
    const count = Math.floor((canvas.width * canvas.height) / 14000);
    this.particles = Array.from({ length: count }, () => new Particle(canvas.width, canvas.height));
  }

  private animate = () => {
    this.animationId = requestAnimationFrame(this.animate);
    const canvas = this.canvasRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of this.particles) {
      p.update(canvas.width, canvas.height, this.mouseX, this.mouseY);
      p.draw(this.ctx);
    }

    // Draw connections
    const isDark = !document.documentElement.classList.contains('light-mode');
    const lineColor = isDark ? '29, 233, 182' : '0, 105, 75';

    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 120;

        if (dist < maxDist) {
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(${lineColor}, ${(1 - dist / maxDist) * 0.25})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }
  };
}

class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;

  constructor(w: number, h: number) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.size = Math.random() * 1.5 + 0.5;
  }

  update(w: number, h: number, mx: number, my: number) {
    // Subtle mouse repulsion
    const dx = this.x - mx;
    const dy = this.y - my;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 100) {
      this.vx += (dx / dist) * 0.06;
      this.vy += (dy / dist) * 0.06;
    }

    // Dampen velocity
    this.vx *= 0.99;
    this.vy *= 0.99;

    this.x += this.vx;
    this.y += this.vy;

    // Wrap
    if (this.x < 0) this.x = w;
    if (this.x > w) this.x = 0;
    if (this.y < 0) this.y = h;
    if (this.y > h) this.y = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const isDark = !document.documentElement.classList.contains('light-mode');
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = isDark ? 'rgba(29,233,182,0.4)' : 'rgba(0,105,75,0.35)';
    ctx.fill();
  }
}
