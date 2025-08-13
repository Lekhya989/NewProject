import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SlotSelection } from './slot-selection';

describe('Slotselection', () => {
  let component: SlotSelection;
  let fixture: ComponentFixture<SlotSelection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SlotSelection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlotSelection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
