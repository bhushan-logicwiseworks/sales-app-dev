import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PickAnimationPage } from './pick-animation.page';

describe('PickAnimationPage', () => {
  let component: PickAnimationPage;
  let fixture: ComponentFixture<PickAnimationPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PickAnimationPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
