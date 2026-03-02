import { CasaProduttrice, Film } from '../../../interface/schema';
import { Service } from './../service/service';
import { Component, OnInit } from '@angular/core';
import { FiglioCliente } from '../figlio-cliente/figlio-cliente';
import { FiglioCasaEditrice } from "../figlio-casa-editrice/figlio-casa-editrice";
import { FiglioAggiungiFilm } from '../figlio-aggiungi-film/figlio-aggiungi-film';

@Component({
  selector: 'padre-film',
  imports: [FiglioCliente, FiglioCasaEditrice, FiglioAggiungiFilm],
  templateUrl: './padre-film.html',
  styleUrl: './padre-film.css',
})
export class PadreFilm {
  constructor(public service: Service) {}
  film: Film[] = [];
  filmSelezionato: Film | null = null;
  incassoTotale: number = 0;
  caseProduttrici: CasaProduttrice[] = [];

  ngOnInit() {
    this.film = this.service.film;
    this.caseProduttrici = this.service.case_produttrici;
  }

  setFilm(f: Film) {
    this.filmSelezionato = f;
  }

  aggiornaIncassoTotale(incasso: number): void {
    this.incassoTotale += incasso;
  }

  aggiungiFilm(film: Film): void {
    this.film.push(film);
  }
}
