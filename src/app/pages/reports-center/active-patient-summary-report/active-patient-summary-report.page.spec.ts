import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivePatientSummaryReportPage } from './active-patient-summary-report.page';

describe('ActivePatientSummaryReportPage', () => {
  let component: ActivePatientSummaryReportPage;
  let fixture: ComponentFixture<ActivePatientSummaryReportPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ActivePatientSummaryReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
