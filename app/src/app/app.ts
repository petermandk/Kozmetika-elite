import { Component } from '@angular/core';
import { Header } from './components/header/header';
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
  imports: [Services, Header, Hero, Contact, Faq, Gallery, DarcekovaPoukazka, Vitajte, About, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}








