import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlobalIonChipPatientCategoryPage } from './global-ion-chip-patient-category.page';

describe('GlobalIonChipPatientCategoryPage', () => {
  let component: GlobalIonChipPatientCategoryPage;
  let fixture: ComponentFixture<GlobalIonChipPatientCategoryPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GlobalIonChipPatientCategoryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
