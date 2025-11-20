import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntranceExams } from './entrance-exams';

describe('EntranceExams', () => {
  let component: EntranceExams;
  let fixture: ComponentFixture<EntranceExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntranceExams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EntranceExams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
