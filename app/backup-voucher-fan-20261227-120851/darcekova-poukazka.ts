import { Component } from '@angular/core';

@Component({
  selector: 'app-darcekova-poukazka',
  standalone: true,
  template: `
    <section class="gift-section" id="darcekove-poukazky">
      <div class="gift-container">
        <div class="gift-content">
          <span class="gift-eyebrow">KOZMETIKA ELITE</span>
          <h2>Darčekové poukážky</h2>
          <p class="gift-subtitle">Darujte krásu a chvíle oddychu</p>
          <p class="gift-description">
            Potešte svojich blízkych darčekovou poukážkou na kozmetické
            ošetrenia v Kozmetika Elite. Vhodný darček na každú príležitosť.
          </p>
          <a href="#contact" class="gift-button">MÁM ZÁUJEM O POUKÁŽKU</a>
        </div>

        <div class="gift-voucher-image">
          <img
            src="images/voucher.jpg"
            alt="Darčeková poukážka Kozmetika Elite"
            loading="lazy"
          >
        </div>
      </div>
    </section>
  `,
  styleUrl: './darcekova-poukazka.scss'
})
export class DarcekovaPoukazka {}