import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PadreFilm } from './padre-film';

describe('PadreFilm', () => {
  let component: PadreFilm;
  let fixture: ComponentFixture<PadreFilm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PadreFilm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PadreFilm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
