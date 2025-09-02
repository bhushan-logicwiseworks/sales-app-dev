import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotActivePatientSummaryReportPage } from './not-active-patient-summary-report.page';

describe('NotActivePatientSummaryReportPage', () => {
  let component: NotActivePatientSummaryReportPage;
  let fixture: ComponentFixture<NotActivePatientSummaryReportPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(NotActivePatientSummaryReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
