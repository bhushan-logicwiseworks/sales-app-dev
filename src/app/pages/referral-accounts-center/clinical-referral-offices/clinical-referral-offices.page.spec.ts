import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClinicalReferralOfficesPage } from './clinical-referral-offices.page';

describe('ClinicalReferralOfficesPage', () => {
  let component: ClinicalReferralOfficesPage;
  let fixture: ComponentFixture<ClinicalReferralOfficesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ClinicalReferralOfficesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
