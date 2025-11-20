import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Topcoursedetail } from './topcoursedetail';

describe('Topcoursedetail', () => {
  let component: Topcoursedetail;
  let fixture: ComponentFixture<Topcoursedetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Topcoursedetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Topcoursedetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
