import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActTest } from './act-test';

describe('ActTest', () => {
  let component: ActTest;
  let fixture: ComponentFixture<ActTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
