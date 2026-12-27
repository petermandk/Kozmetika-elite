import { AfterViewInit, Component, ElementRef, HostListener, ViewChild, signal, isDevMode } from '@angular/core';
import { Header } from './components/header/header';
import { Branding } from './components/branding/branding';
import { Hero } from './components/hero/hero';
import { Footer } from './components/footer/footer';
import { Contact } from './components/contact/contact';
import { Faq } from './components/faq/faq';
import { Gallery } from './components/gallery/gallery';
import { DarcekovaPoukazka } from './components/darcekova-poukazka/darcekova-poukazka';
import { Vitajte } from './components/vitajte/vitajte';
import { Services } from './components/services/services';
import { About } from './components/about/about';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Branding, Services, Header, Hero, Contact, Faq, Gallery, DarcekovaPoukazka, Vitajte, About, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit {
  readonly showBranding =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/branding' &&
    isDevMode();
  @ViewChild('blogTrack') blogTrack?: ElementRef<HTMLElement>;

  readonly canScrollBlogPrev = signal(false);
  readonly canScrollBlogNext = signal(false);

  ngAfterViewInit(): void {
    requestAnimationFrame(() => this.updateBlogArrows());
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateBlogArrows();
  }

  updateBlogArrows(): void {
    const el = this.blogTrack?.nativeElement;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

    this.canScrollBlogPrev.set(el.scrollLeft > 12);
    this.canScrollBlogNext.set(el.scrollLeft < maxScroll - 2);
  }

  scrollBlog(direction: -1 | 1): void {
    const el = this.blogTrack?.nativeElement;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

    const target = Math.max(
      0,
      Math.min(maxScroll, el.scrollLeft + direction * el.clientWidth * 0.75)
    );

    el.scrollTo({ left: target, behavior: 'smooth' });
  }
}








