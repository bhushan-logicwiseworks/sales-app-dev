import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BiometricGuardPage } from './biometric-guard.page';

describe('BiometricGuardPage', () => {
  let component: BiometricGuardPage;
  let fixture: ComponentFixture<BiometricGuardPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(BiometricGuardPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
