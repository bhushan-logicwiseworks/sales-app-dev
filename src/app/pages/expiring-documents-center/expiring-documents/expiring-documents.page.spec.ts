import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpiringDocumentsPage } from './expiring-documents.page';

describe('ExpiringDocumentsPage', () => {
  let component: ExpiringDocumentsPage;
  let fixture: ComponentFixture<ExpiringDocumentsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ExpiringDocumentsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
