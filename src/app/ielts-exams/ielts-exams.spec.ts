import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IeltsExams } from './ielts-exams';

describe('IeltsExams', () => {
  let component: IeltsExams;
  let fixture: ComponentFixture<IeltsExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IeltsExams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IeltsExams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
