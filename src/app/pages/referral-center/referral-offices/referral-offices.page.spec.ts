import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReferralOfficesPage } from './referral-offices.page';

describe('ReferralOfficesPage', () => {
  let component: ReferralOfficesPage;
  let fixture: ComponentFixture<ReferralOfficesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ReferralOfficesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
