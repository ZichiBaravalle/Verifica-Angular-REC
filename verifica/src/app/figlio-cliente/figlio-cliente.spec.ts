import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiglioCliente } from './figlio-cliente';

describe('FiglioCliente', () => {
  let component: FiglioCliente;
  let fixture: ComponentFixture<FiglioCliente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiglioCliente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiglioCliente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
