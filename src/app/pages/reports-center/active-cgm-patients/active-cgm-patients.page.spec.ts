import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActiveCgmPatientsPage } from './active-cgm-patients.page';

describe('ActiveCgmPatientsPage', () => {
  let component: ActiveCgmPatientsPage;
  let fixture: ComponentFixture<ActiveCgmPatientsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ActiveCgmPatientsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
