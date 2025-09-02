import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnswersReferralPortalImpersonationToolPage } from './answers-referral-portal-impersonation-tool.page';

describe('AnswersReferralPortalImpersonationToolPage', () => {
  let component: AnswersReferralPortalImpersonationToolPage;
  let fixture: ComponentFixture<AnswersReferralPortalImpersonationToolPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(AnswersReferralPortalImpersonationToolPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
