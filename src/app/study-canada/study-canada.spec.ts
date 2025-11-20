import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudyCanada } from './study-canada';

describe('StudyCanada', () => {
  let component: StudyCanada;
  let fixture: ComponentFixture<StudyCanada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudyCanada]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudyCanada);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
