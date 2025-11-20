import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbaFinance } from './mba-finance';

describe('MbaFinance', () => {
  let component: MbaFinance;
  let fixture: ComponentFixture<MbaFinance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MbaFinance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MbaFinance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
