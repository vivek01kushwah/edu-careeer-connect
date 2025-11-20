import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Topcourses } from './topcourses';

describe('Topcourses', () => {
  let component: Topcourses;
  let fixture: ComponentFixture<Topcourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Topcourses]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Topcourses);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
