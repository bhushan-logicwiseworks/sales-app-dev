import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReferralsByMonthCgmPage } from './referrals-by-month-cgm.page';

describe('ReferralsByMonthCgmPage', () => {
  let component: ReferralsByMonthCgmPage;
  let fixture: ComponentFixture<ReferralsByMonthCgmPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ReferralsByMonthCgmPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
