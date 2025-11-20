import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SatTest } from './sat-test';

describe('SatTest', () => {
  let component: SatTest;
  let fixture: ComponentFixture<SatTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SatTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SatTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
