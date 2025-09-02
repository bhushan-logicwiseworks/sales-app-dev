import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PendingPatientsPage } from './pending-patients.page';

describe('PendingPatientsPage', () => {
  let component: PendingPatientsPage;
  let fixture: ComponentFixture<PendingPatientsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PendingPatientsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
