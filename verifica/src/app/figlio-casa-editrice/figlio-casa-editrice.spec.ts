import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiglioCasaEditrice } from './figlio-casa-editrice';

describe('FiglioCasaEditrice', () => {
  let component: FiglioCasaEditrice;
  let fixture: ComponentFixture<FiglioCasaEditrice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiglioCasaEditrice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiglioCasaEditrice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
