import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToeflExams } from './toefl-exams';

describe('ToeflExams', () => {
  let component: ToeflExams;
  let fixture: ComponentFixture<ToeflExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToeflExams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToeflExams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
