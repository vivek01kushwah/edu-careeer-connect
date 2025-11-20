import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopNit } from './top-nit';

describe('TopNit', () => {
  let component: TopNit;
  let fixture: ComponentFixture<TopNit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopNit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopNit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
