export interface Film {
  id: number;
  titolo: string;
  regista: string;
  anno: number;
  casa_prod: string;
  incasso: number;
  nazione: string;
}

export interface Utente {
  cognome: string;
  nome: string;
  eta: number;
  nazione: string;
  film_affittati: number[];
}

export interface CasaProduttrice {
  nome: string;
  anno_fondazione: number;
  sede: string;
  ceo: string;
  dipendenti: number;
}
