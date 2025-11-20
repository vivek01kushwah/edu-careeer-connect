import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudyUsa } from './study-usa';

describe('StudyUsa', () => {
  let component: StudyUsa;
  let fixture: ComponentFixture<StudyUsa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudyUsa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudyUsa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
