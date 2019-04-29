import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AmCompComponent } from './am-comp.component';

describe('AmCompComponent', () => {
  let component: AmCompComponent;
  let fixture: ComponentFixture<AmCompComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AmCompComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AmCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
