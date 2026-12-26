import { Component, ViewEncapsulation } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Contact } from './components/contact/contact';
import { Faq } from './components/faq/faq';
import { Gallery } from './components/gallery/gallery';
import { Services } from './components/services/services';
import { About } from './components/about/about';

@Component({
  selector: 'app-root',
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [Header, Hero, Contact, Faq, Gallery, Services, About],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}




