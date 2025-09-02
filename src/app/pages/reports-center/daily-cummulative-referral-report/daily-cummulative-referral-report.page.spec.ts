import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DailyCummulativeReferralReportPage } from './daily-cummulative-referral-report.page';

describe('DailyCummulativeReferralReportPage', () => {
  let component: DailyCummulativeReferralReportPage;
  let fixture: ComponentFixture<DailyCummulativeReferralReportPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(DailyCummulativeReferralReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
