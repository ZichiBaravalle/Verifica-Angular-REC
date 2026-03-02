import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CasaProduttrice, Film } from '../../../interface/schema';
import { Service } from '../service/service';

@Component({
  selector: 'app-figlio-casa-editrice',
  imports: [],
  templateUrl: './figlio-casa-editrice.html',
  styleUrl: './figlio-casa-editrice.css',
})
export class FiglioCasaEditrice {
  constructor(public service: Service) {}
  @Input() casa: CasaProduttrice | undefined = undefined;
  @Output() inviaIncasso: EventEmitter<number> = new EventEmitter<number>();
  caseProduttrici: CasaProduttrice[] = [];
  film: Film[] = [];

  ngOnInit() {
    this.caseProduttrici = this.service.case_produttrici;
    this.film = this.service.film;
  }

  inviaIncassoAlPadre(): void {
    this.inviaIncasso.emit(this.film.reduce((acc, film) => {
      if (film.casa_prod === this.casa?.nome) {
        return acc + film.incasso;
      }
      return acc;
    }, 0));
  }
}
