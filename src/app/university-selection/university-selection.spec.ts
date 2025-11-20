import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniversitySelection } from './university-selection';

describe('UniversitySelection', () => {
  let component: UniversitySelection;
  let fixture: ComponentFixture<UniversitySelection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UniversitySelection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UniversitySelection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
