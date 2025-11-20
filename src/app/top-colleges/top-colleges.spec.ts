import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopColleges } from './top-colleges';

describe('TopColleges', () => {
  let component: TopColleges;
  let fixture: ComponentFixture<TopColleges>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopColleges]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopColleges);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
