import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReferralOfficeDetailsPage } from './referral-office-details.page';

describe('ReferralOfficeDetailsPage', () => {
  let component: ReferralOfficeDetailsPage;
  let fixture: ComponentFixture<ReferralOfficeDetailsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ReferralOfficeDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
