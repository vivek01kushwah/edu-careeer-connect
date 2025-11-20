import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopMbaCollege } from './top-mba-college';

describe('TopMbaCollege', () => {
  let component: TopMbaCollege;
  let fixture: ComponentFixture<TopMbaCollege>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopMbaCollege]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopMbaCollege);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
