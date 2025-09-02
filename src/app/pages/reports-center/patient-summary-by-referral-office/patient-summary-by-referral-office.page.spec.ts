import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientSummaryByReferralOfficePage } from './patient-summary-by-referral-office.page';

describe('PatientSummaryByReferralOfficePage', () => {
  let component: PatientSummaryByReferralOfficePage;
  let fixture: ComponentFixture<PatientSummaryByReferralOfficePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PatientSummaryByReferralOfficePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
