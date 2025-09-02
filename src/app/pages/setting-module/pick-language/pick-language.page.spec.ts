import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PickLanguagePage } from './pick-language.page';

describe('PickLanguagePage', () => {
  let component: PickLanguagePage;
  let fixture: ComponentFixture<PickLanguagePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PickLanguagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
