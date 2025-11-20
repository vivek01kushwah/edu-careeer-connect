import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbaMarketing } from './mba-marketing';

describe('MbaMarketing', () => {
  let component: MbaMarketing;
  let fixture: ComponentFixture<MbaMarketing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MbaMarketing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MbaMarketing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
