import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestPreparation } from './test-preparation';

describe('TestPreparation', () => {
  let component: TestPreparation;
  let fixture: ComponentFixture<TestPreparation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestPreparation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestPreparation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
