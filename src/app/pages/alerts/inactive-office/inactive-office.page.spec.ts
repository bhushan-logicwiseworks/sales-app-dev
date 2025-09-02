import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InactiveofficePage } from './inactive-office.page';

describe('InactiveofficePage', () => {
  let component: InactiveofficePage;
  let fixture: ComponentFixture<InactiveofficePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(InactiveofficePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
