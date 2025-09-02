import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShowPdfPage } from './show-pdf.page';

describe('ShowPdfPage', () => {
  let component: ShowPdfPage;
  let fixture: ComponentFixture<ShowPdfPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ShowPdfPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
