import { ComponentFixture, TestBed, async } from '@angular/core/testing';
import { ContactNotePage } from './contact-note.page';

describe('ContactNotePage', () => {
  let component: ContactNotePage;
  let fixture: ComponentFixture<ContactNotePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ContactNotePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
