import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompanyKpisPage } from './company-kpis.page';

describe('CompanyKpisPage', () => {
  let component: CompanyKpisPage;
  let fixture: ComponentFixture<CompanyKpisPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CompanyKpisPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
