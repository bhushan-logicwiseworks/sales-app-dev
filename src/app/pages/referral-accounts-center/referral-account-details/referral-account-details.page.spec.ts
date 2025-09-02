import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReferralAccountDetailsPage } from './referral-account-details.page';

describe('ReferralAccountDetailsPage', () => {
  let component: ReferralAccountDetailsPage;
  let fixture: ComponentFixture<ReferralAccountDetailsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ReferralAccountDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
