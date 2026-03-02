import { Component, Input } from '@angular/core';
import { Film, Utente } from '../../../interface/schema';
import { Service } from '../service/service';

@Component({
  selector: 'figlio-cliente',
  imports: [],
  templateUrl: './figlio-cliente.html',
  styleUrl: './figlio-cliente.css',
})
export class FiglioCliente {
  constructor(public service: Service) {}

  @Input() film: Film | null = null;
  clienti: Utente[] = [];

  ngOnInit() {
    this.clienti = this.service.utenti;
  }
}
