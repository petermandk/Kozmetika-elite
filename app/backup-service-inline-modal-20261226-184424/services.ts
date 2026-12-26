import { SERVICE_DETAILS, ServiceDetail } from './services-data';
import { Component , HostListener } from '@angular/core';
@Component({selector:'app-services',standalone:true,templateUrl:'./services.html',styleUrl:'./services.scss'})
export class Services {
  selectedDetail: ServiceDetail | null = null;
  openDetail(id: string): void { this.selectedDetail = SERVICE_DETAILS.find(item => item.id === id) ?? null; }
  closeDetail(): void { this.selectedDetail = null; }
  @HostListener('document:keydown.escape') onEscape(): void { this.closeDetail(); }
}

