import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Film } from '../../../interface/schema';

@Component({
  selector: 'app-figlio-aggiungi-film',
  imports: [FormsModule],
  templateUrl: './figlio-aggiungi-film.html',
  styleUrl: './figlio-aggiungi-film.css',
})
export class FiglioAggiungiFilm {
  @Output() filmAggiunto = new EventEmitter<Film>();

  nuovoFilm = {
    titolo: '',
    regista: '',
    anno: new Date().getFullYear(),
    casa_prod: '',
    incasso: 0,
    nazione: '',
  };

  submit(): void {
    const film: Film = {
      id: Date.now(),
      ...this.nuovoFilm,
    };
    this.filmAggiunto.emit(film);
    this.nuovoFilm = {
      titolo: '',
      regista: '',
      anno: new Date().getFullYear(),
      casa_prod: '',
      incasso: 0,
      nazione: '',
    };
  }
}
