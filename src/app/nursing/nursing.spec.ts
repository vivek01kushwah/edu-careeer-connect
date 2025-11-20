import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nursing } from './nursing';

describe('Nursing', () => {
  let component: Nursing;
  let fixture: ComponentFixture<Nursing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nursing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nursing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
