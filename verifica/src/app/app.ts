import { Component, signal } from '@angular/core';
import { PadreFilm } from './padre-film/padre-film';

@Component({
  selector: 'app-root',
  imports: [PadreFilm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('verifica');
}
