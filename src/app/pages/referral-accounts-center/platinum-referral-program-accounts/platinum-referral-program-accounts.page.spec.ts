import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlatinumReferralProgramAccountsPage } from './platinum-referral-program-accounts.page';

describe('PlatinumReferralProgramAccountsPage', () => {
  let component: PlatinumReferralProgramAccountsPage;
  let fixture: ComponentFixture<PlatinumReferralProgramAccountsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PlatinumReferralProgramAccountsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
