import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CareerGuidance } from './career-guidance';

describe('CareerGuidance', () => {
  let component: CareerGuidance;
  let fixture: ComponentFixture<CareerGuidance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CareerGuidance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CareerGuidance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
