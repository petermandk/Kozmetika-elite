import { Component, ViewEncapsulation } from '@angular/core';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}


