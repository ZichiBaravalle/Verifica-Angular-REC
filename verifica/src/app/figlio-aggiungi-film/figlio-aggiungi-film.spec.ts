import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiglioAggiungiFilm } from './figlio-aggiungi-film';

describe('FiglioAggiungiFilm', () => {
  let component: FiglioAggiungiFilm;
  let fixture: ComponentFixture<FiglioAggiungiFilm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiglioAggiungiFilm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiglioAggiungiFilm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
