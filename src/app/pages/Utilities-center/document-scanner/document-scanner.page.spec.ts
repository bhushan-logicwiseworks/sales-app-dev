import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DocumentScannerPage } from './document-scanner.page';

describe('DocumentScannerPage', () => {
  let component: DocumentScannerPage;
  let fixture: ComponentFixture<DocumentScannerPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(DocumentScannerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
