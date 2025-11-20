import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PteTest } from './pte-test';

describe('PteTest', () => {
  let component: PteTest;
  let fixture: ComponentFixture<PteTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PteTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PteTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
