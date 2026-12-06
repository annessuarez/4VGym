import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitorModal } from './monitor-modal';

describe('MonitorModal', () => {
  let component: MonitorModal;
  let fixture: ComponentFixture<MonitorModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorModal],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
