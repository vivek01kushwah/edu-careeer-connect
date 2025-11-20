import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudyAbroadHelp } from './study-abroad-help';

describe('StudyAbroadHelp', () => {
  let component: StudyAbroadHelp;
  let fixture: ComponentFixture<StudyAbroadHelp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudyAbroadHelp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudyAbroadHelp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
