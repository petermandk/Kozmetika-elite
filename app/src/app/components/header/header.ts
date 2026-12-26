import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  readonly scrolled = signal(false);
  readonly mobileMenuOpen = signal(false);
  @HostListener('window:scroll')
  onWindowScroll(): void { this.scrolled.set(window.scrollY > 60); }
  toggleMobileMenu(): void { this.mobileMenuOpen.update(value => !value); }
  closeMobileMenu(): void { this.mobileMenuOpen.set(false); }
}
