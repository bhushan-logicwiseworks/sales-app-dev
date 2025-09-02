import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientStatusPage } from './patient-status.page';

describe('PatientStatusPage', () => {
  let component: PatientStatusPage;
  let fixture: ComponentFixture<PatientStatusPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PatientStatusPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
