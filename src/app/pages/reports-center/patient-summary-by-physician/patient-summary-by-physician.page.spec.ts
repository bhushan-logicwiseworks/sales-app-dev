import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientSummaryByPhysicianPage } from './patient-summary-by-physician.page';

describe('PatientSummaryByPhysicianPage', () => {
  let component: PatientSummaryByPhysicianPage;
  let fixture: ComponentFixture<PatientSummaryByPhysicianPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PatientSummaryByPhysicianPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
