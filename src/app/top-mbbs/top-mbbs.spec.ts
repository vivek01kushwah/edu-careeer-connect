import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopMbbs } from './top-mbbs';

describe('TopMbbs', () => {
  let component: TopMbbs;
  let fixture: ComponentFixture<TopMbbs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopMbbs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopMbbs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
