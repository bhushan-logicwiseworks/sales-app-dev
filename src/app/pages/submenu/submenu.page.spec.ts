import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubmenuPage } from './submenu.page';

describe('SubmenuPage', () => {
  let component: SubmenuPage;
  let fixture: ComponentFixture<SubmenuPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SubmenuPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
