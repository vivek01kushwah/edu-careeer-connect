import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollegeCompare } from './college-compare';

describe('CollegeCompare', () => {
  let component: CollegeCompare;
  let fixture: ComponentFixture<CollegeCompare>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollegeCompare]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollegeCompare);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
