import { CasaProduttrice, Film, Utente } from '../../../interface/schema';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Service {
  film: Film[] = [
  {
    "id": 1,
    "titolo": "Ombre sul Futuro",
    "regista": "Luca Bianchi",
    "anno": 2018,
    "casa_prod": "Titan Pictures",
    "incasso": 45.7,
    "nazione": "Italia"
  },
  {
    "id": 2,
    "titolo": "Last Horizon",
    "regista": "Mark Stevenson",
    "anno": 2020,
    "casa_prod": "Aurora Studios",
    "incasso": 120.4,
    "nazione": "USA"
  },
  {
    "id": 3,
    "titolo": "Il Codice delle Stelle",
    "regista": "Giulia Rossi",
    "anno": 2019,
    "casa_prod": "Silver Frame Entertainment",
    "incasso": 78.2,
    "nazione": "Italia"
  },
  {
    "id": 4,
    "titolo": "Frozen Legacy",
    "regista": "Anna Müller",
    "anno": 2021,
    "casa_prod": "Titan Pictures",
    "incasso": 95.6,
    "nazione": "Germania"
  },
  {
    "id": 5,
    "titolo": "Midnight Escape",
    "regista": "Carlos Ramirez",
    "anno": 2017,
    "casa_prod": "Aurora Studios",
    "incasso": 60.3,
    "nazione": "Spagna"
  },
  {
    "id": 6,
    "titolo": "L'Ultimo Viaggio",
    "regista": "Pierre Dubois",
    "anno": 2016,
    "casa_prod": "Silver Frame Entertainment",
    "incasso": 33.9,
    "nazione": "Francia"
  },
  {
    "id": 7,
    "titolo": "Cyber City",
    "regista": "John Carter",
    "anno": 2022,
    "casa_prod": "Titan Pictures",
    "incasso": 150.8,
    "nazione": "USA"
  },
  {
    "id": 8,
    "titolo": "La Notte dei Ricordi",
    "regista": "Sara Conti",
    "anno": 2015,
    "casa_prod": "Aurora Studios",
    "incasso": 25.4,
    "nazione": "Italia"
  },
  {
    "id": 9,
    "titolo": "Beyond the Ocean",
    "regista": "Emily Clark",
    "anno": 2019,
    "casa_prod": "Silver Frame Entertainment",
    "incasso": 88.1,
    "nazione": "UK"
  },
  {
    "id": 10,
    "titolo": "Desert Storm",
    "regista": "Ahmed Hassan",
    "anno": 2021,
    "casa_prod": "Titan Pictures",
    "incasso": 110.5,
    "nazione": "Egitto"
  }
]




utenti: Utente[] = [
  {
    "cognome": "Rossi",
    "nome": "Marco",
    "eta": 34,
    "nazione": "Italia",
    "film_affittati": [1, 3, 7]
  },
  {
    "cognome": "Smith",
    "nome": "Anna",
    "eta": 28,
    "nazione": "USA",
    "film_affittati": [2, 7, 9]
  },
  {
    "cognome": "Dubois",
    "nome": "Claire",
    "eta": 41,
    "nazione": "Francia",
    "film_affittati": [6, 3]
  },
  {
    "cognome": "Garcia",
    "nome": "Luis",
    "eta": 37,
    "nazione": "Spagna",
    "film_affittati": [5, 2, 10]
  },
  {
    "cognome": "Müller",
    "nome": "Thomas",
    "eta": 45,
    "nazione": "Germania",
    "film_affittati": [4, 1]
  },
  {
    "cognome": "Brown",
    "nome": "Emily",
    "eta": 30,
    "nazione": "UK",
    "film_affittati": [9, 8, 2]
  }
]


case_produttrici: CasaProduttrice[] = [
  {
    "nome": "Titan Pictures",
    "anno_fondazione": 1995,
    "sede": "Los Angeles",
    "ceo": "Robert King",
    "dipendenti": 350
  },
  {
    "nome": "Aurora Studios",
    "anno_fondazione": 2001,
    "sede": "New York",
    "ceo": "Laura White",
    "dipendenti": 210
  },
  {
    "nome": "Silver Frame Entertainment",
    "anno_fondazione": 1988,
    "sede": "Londra",
    "ceo": "Andrew Collins",
    "dipendenti": 420
  }
]
}
