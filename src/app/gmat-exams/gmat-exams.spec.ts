import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GmatExams } from './gmat-exams';

describe('GmatExams', () => {
  let component: GmatExams;
  let fixture: ComponentFixture<GmatExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GmatExams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GmatExams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
