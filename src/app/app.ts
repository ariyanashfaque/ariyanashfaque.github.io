import {
  Component, OnInit, OnDestroy, ElementRef, Renderer2,
  ViewChild, signal, ChangeDetectionStrategy, HostListener,
  ChangeDetectorRef
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeService } from './core/services/theme.service';

interface NavLink { label: string; href: string; }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, MatIconModule, MatButtonModule, MatTooltipModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  @ViewChild('cursorDot', { static: true }) cursorDot!: ElementRef<HTMLElement>;
  @ViewChild('cursorRing', { static: true }) cursorRing!: ElementRef<HTMLElement>;

  readonly navLinks: NavLink[] = [
    { label: 'About',      href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects',   href: '#projects' },
    { label: 'Writing',    href: '#writing' },
    { label: 'Contact',    href: '#contact' },
  ];

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  private ringX = 0;
  private ringY = 0;
  private dotX = 0;
  private dotY = 0;
  private mouseX = 0;
  private mouseY = 0;
  private animId!: number;
  private isHovering = false;
  private isClicking = false;
  private cursorWrapper!: HTMLElement;

  constructor(
    public theme: ThemeService,
    private renderer: Renderer2,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.startCursorLoop();
    document.addEventListener('mousemove', this.onMouseMove);
    document.addEventListener('mousedown', this.onMouseDown);
    document.addEventListener('mouseup', this.onMouseUp);
    document.addEventListener('mouseover', this.onMouseOver);
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animId);
    document.removeEventListener('mousemove', this.onMouseMove);
    document.removeEventListener('mousedown', this.onMouseDown);
    document.removeEventListener('mouseup', this.onMouseUp);
    document.removeEventListener('mouseover', this.onMouseOver);
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 60);
  }

  toggleMenu() { this.menuOpen.set(!this.menuOpen()); }
  closeMenu() { this.menuOpen.set(false); }

  private onMouseMove = (e: MouseEvent) => {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
    this.dotX = e.clientX;
    this.dotY = e.clientY;
  };

  private onMouseDown = () => {
    this.isClicking = true;
    this.cursorWrapper?.classList.add('clicking');
  };

  private onMouseUp = () => {
    this.isClicking = false;
    this.cursorWrapper?.classList.remove('clicking');
  };

  private onMouseOver = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const hoverable = target.closest('a, button, [role="button"], mat-chip, .hoverable');
    if (hoverable && !this.isHovering) {
      this.isHovering = true;
      this.cursorWrapper?.classList.add('hovering');
    } else if (!hoverable && this.isHovering) {
      this.isHovering = false;
      this.cursorWrapper?.classList.remove('hovering');
    }
  };

  private startCursorLoop() {
    const loop = () => {
      // Dot snaps immediately (set in mousemove)
      const dot = this.cursorDot?.nativeElement;
      const ring = this.cursorRing?.nativeElement;
      const wrapper = dot?.parentElement;

      if (!this.cursorWrapper && wrapper) {
        this.cursorWrapper = wrapper;
      }

      if (dot) {
        dot.style.left = `${this.dotX}px`;
        dot.style.top  = `${this.dotY}px`;
      }

      // Ring lerps (smooth lag)
      if (ring) {
        this.ringX += (this.mouseX - this.ringX) * 0.12;
        this.ringY += (this.mouseY - this.ringY) * 0.12;
        ring.style.left = `${this.ringX}px`;
        ring.style.top  = `${this.ringY}px`;
      }

      this.animId = requestAnimationFrame(loop);
    };
    this.animId = requestAnimationFrame(loop);
  }
}
