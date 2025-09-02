import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReferralOfficeEditPage } from './referral-office-edit.page';

describe('ReferralOfficeEditPage', () => {
  let component: ReferralOfficeEditPage;
  let fixture: ComponentFixture<ReferralOfficeEditPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ReferralOfficeEditPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
