import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DEnglish } from './d-english';

describe('DEnglish', () => {
  let component: DEnglish;
  let fixture: ComponentFixture<DEnglish>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DEnglish]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DEnglish);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
