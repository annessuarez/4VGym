import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActividadModal } from './actividad-modal';

describe('ActividadModal', () => {
  let component: ActividadModal;
  let fixture: ComponentFixture<ActividadModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActividadModal],
    }).compileComponents();

    fixture = TestBed.createComponent(ActividadModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
