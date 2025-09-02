import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientPiStatusReportPage } from './patient-pi-status-report.page';

describe('PatientPiStatusReportPage', () => {
  let component: PatientPiStatusReportPage;
  let fixture: ComponentFixture<PatientPiStatusReportPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PatientPiStatusReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
