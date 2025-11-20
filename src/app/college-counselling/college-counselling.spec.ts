import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollegeCounselling } from './college-counselling';

describe('CollegeCounselling', () => {
  let component: CollegeCounselling;
  let fixture: ComponentFixture<CollegeCounselling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollegeCounselling]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollegeCounselling);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
