import { AfterViewInit, Component, ElementRef, HostListener, ViewChild, signal } from '@angular/core';
@Component({ selector: 'app-gallery', standalone: true, imports: [], templateUrl: './gallery.html', styleUrl: './gallery.scss' })
export class Gallery implements AfterViewInit {
  @ViewChild('galleryTrack') galleryTrack?: ElementRef<HTMLElement>;
  readonly canScrollPrev = signal(false);
  readonly canScrollNext = signal(false);
  ngAfterViewInit(): void {
    requestAnimationFrame(() => this.updateArrows());
  }
  @HostListener('window:resize')
  onResize(): void { this.updateArrows(); }
  updateArrows(): void {
    const el = this.galleryTrack?.nativeElement;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    this.canScrollPrev.set(el.scrollLeft > 12);
    this.canScrollNext.set(el.scrollLeft < maxScroll - 2);
  }
  scrollGallery(direction: -1 | 1): void {
    const el = this.galleryTrack?.nativeElement;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = Math.max(0, Math.min(maxScroll, el.scrollLeft + direction * el.clientWidth * 0.75));
    el.scrollTo({ left: target, behavior: 'smooth' });
  }
}

