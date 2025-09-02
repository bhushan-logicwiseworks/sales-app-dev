import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FieldSalesCommissionReportPage } from './field-sales-commission-report.page';

describe('FieldSalesCommissionReportPage', () => {
  let component: FieldSalesCommissionReportPage;
  let fixture: ComponentFixture<FieldSalesCommissionReportPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(FieldSalesCommissionReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
