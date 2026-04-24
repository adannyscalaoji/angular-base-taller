import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichaEstudianteComponent } from './ficha-estudiante';

describe('FichaEstudianteComponent', () => {
  let component: FichaEstudianteComponent;
  let fixture: ComponentFixture<FichaEstudianteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FichaEstudianteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FichaEstudianteComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
