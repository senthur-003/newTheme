import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashBoardLayout } from './dash-board-layout';

describe('DashBoardLayout', () => {
  let component: DashBoardLayout;
  let fixture: ComponentFixture<DashBoardLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashBoardLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashBoardLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
