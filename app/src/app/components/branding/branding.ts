import { Component } from '@angular/core';

interface BrandColor {
  name: string;
  hex: string;
  usage: string;
}

@Component({
  selector: 'app-branding',
  standalone: true,
  templateUrl: './branding.html',
  styleUrl: './branding.scss'
})
export class Branding {
  readonly colors: BrandColor[] = [
    { name: 'Zlatá', hex: '#A88650', usage: 'Hlavné akcenty a tlačidlá' },
    { name: 'Svetlá zlatá', hex: '#C7A675', usage: 'Gradienty' },
    { name: 'Tmavá zlatá', hex: '#8F7041', usage: 'Doplnkové akcenty' },
    { name: 'Tmavohnedá', hex: '#302B27', usage: 'Hlavný text' },
    { name: 'Tlmená hnedosivá', hex: '#766F68', usage: 'Sekundárny text' },
    { name: 'Krémová', hex: '#FAF7F2', usage: 'Hlavné pozadie' },
    { name: 'Teplá béžová', hex: '#E9DFD2', usage: 'Alternatívne sekcie' },
    { name: 'Biela', hex: '#FFFFFF', usage: 'Text na tmavom pozadí' }
  ];

  copied = '';

  async copyColor(hex: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(hex);
      this.copied = hex;
    } catch {
      this.copied = 'Kopírovanie nie je dostupné';
    }
  }
}