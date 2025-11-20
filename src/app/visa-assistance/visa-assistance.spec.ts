import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisaAssistance } from './visa-assistance';

describe('VisaAssistance', () => {
  let component: VisaAssistance;
  let fixture: ComponentFixture<VisaAssistance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisaAssistance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisaAssistance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
