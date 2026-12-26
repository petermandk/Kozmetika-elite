import { SERVICE_DETAILS, ServiceDetail } from './services-data';
import { Component , HostListener } from '@angular/core';
@Component({selector:'app-services',standalone:true,templateUrl:'./services.html',styleUrl:'./services.scss'})
export class Services {
  selectedDetail: ServiceDetail | null = null;
  openDetail(id: string): void { this.selectedDetail = SERVICE_DETAILS.find(item => item.id === id) ?? null; }
  closeDetail(): void { this.selectedDetail = null; }
  @HostListener('document:keydown.escape') onEscape(): void { this.closeDetail(); }

  private serviceOverlay: HTMLDivElement | null = null;
  private previousBodyOverflow = '';
  private previousFocus: HTMLElement | null = null;

  openServicePage(event: MouseEvent): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const link = event.currentTarget as HTMLAnchorElement;
    const url = new URL(link.href, window.location.origin);
    if (url.origin !== window.location.origin || !/^\/sluzby\/[a-z0-9-]+\.html$/.test(url.pathname)) return;
    event.preventDefault();
    this.closeServicePage();
    this.previousFocus = link;
    this.previousBodyOverflow = document.body.style.overflow;
    const overlay = document.createElement('div');
    overlay.className = 'elite-page-overlay';
    overlay.setAttribute('role', 'presentation');
    const dialog = document.createElement('div');
    dialog.className = 'elite-page-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-label', 'Detail kozmetického ošetrenia');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'elite-page-close';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Zavrieť detail ošetrenia');
    close.addEventListener('click', () => this.closeServicePage());
    const frame = document.createElement('iframe');
    frame.className = 'elite-page-frame';
    frame.title = 'Podrobnosti ošetrenia';
    frame.src = url.pathname;
    dialog.append(close, frame);
    overlay.appendChild(dialog);
    overlay.addEventListener('click', e => { if (e.target === overlay) this.closeServicePage(); });
    overlay.style.position = 'fixed'; overlay.style.inset = '0'; overlay.style.zIndex = '10000'; overlay.style.background = 'rgba(35,30,25,.68)'; overlay.style.display = 'flex'; overlay.style.alignItems = 'center'; overlay.style.justifyContent = 'center'; overlay.style.padding = '16px'; overlay.style.boxSizing = 'border-box'; dialog.style.position = 'relative'; dialog.style.width = 'min(100%,850px)'; dialog.style.height = 'min(420px,85vh)'; dialog.style.background = '#faf7f2'; dialog.style.borderRadius = '12px'; dialog.style.overflow = 'hidden'; dialog.style.boxShadow = '0 20px 80px rgba(0,0,0,.25)'; frame.style.display = 'block'; frame.style.width = '100%'; frame.style.height = '100%'; frame.style.border = '0'; close.style.position = 'absolute'; close.style.right = '15px'; close.style.top = '12px'; close.style.zIndex = '2'; close.style.width = '42px'; close.style.height = '42px'; close.style.border = '0'; close.style.borderRadius = '50%'; close.style.background = '#faf7f2'; close.style.color = '#302b27'; close.style.fontSize = '30px'; close.style.cursor = 'pointer'; document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    this.serviceOverlay = overlay;
    close.focus();
  }

  closeServicePage(): void {
    if (!this.serviceOverlay) return;
    this.serviceOverlay.remove();
    this.serviceOverlay = null;
    document.body.style.overflow = this.previousBodyOverflow;
    this.previousFocus?.focus();
    this.previousFocus = null;
  }
}




