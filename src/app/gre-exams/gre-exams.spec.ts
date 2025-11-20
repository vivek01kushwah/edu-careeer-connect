import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GreExams } from './gre-exams';

describe('GreExams', () => {
  let component: GreExams;
  let fixture: ComponentFixture<GreExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GreExams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GreExams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
