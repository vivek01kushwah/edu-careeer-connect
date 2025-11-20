import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudyUk } from './study-uk';

describe('StudyUk', () => {
  let component: StudyUk;
  let fixture: ComponentFixture<StudyUk>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudyUk]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudyUk);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
