import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SlotService } from '../../../../common/Services/slot.service';
import { Slot } from '../../../../common/dtos/Slot-Dto';
import { TaxProfessional } from '../../../../common/dtos/TaxProfessional-Dto';
import { AdminService } from '../../../../common/Services/Admin.service';

@Component({
  standalone: false,
  selector: 'timeslots',
  templateUrl: './time-slots.html',
  styleUrls: ['./time-slots.css']
})
export class TimeSlots implements OnInit {
  slotForm!: FormGroup;
  slots: Slot[] = [];
  taxPros: TaxProfessional[] = [];
  isEditMode: boolean = false;
  editSlotId: number | null = null;
  selectedProName: string = '';
  timeSlots: string[] = [];

  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private slotService: SlotService,       // changed casing to camelCase
    private adminService: AdminService       // changed casing to camelCase
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.getTaxProfessionals();
    this.generateTimeSlots();
  }

  generateTimeSlots() {
    const start = 8;
    const end = 20;
    this.timeSlots = [];
    for (let h = start; h < end; h++) {
      const slot = h.toString().padStart(2, '0') + ':00';
      this.timeSlots.push(slot);
    }
  }

  initializeForm() {
    this.slotForm = this.fb.group({
      taxProfessionalId: ['', Validators.required],
      date: ['', Validators.required],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
    });
  }

  getTaxProfessionals() {
    this.adminService.getTaxProfessionals().subscribe({
      next: (res) => {
        this.taxPros = res.result; // assuming API returns { result: TaxProfessional[] }
      },
      error: () => {
        this.showError('Failed to fetch tax professionals.');
      }
    });
  }

  onTaxProfessionalChange(taxProId: number | string) {
    const id = Number(taxProId);
    const pro = this.taxPros.find(p => p.id === id);
    this.selectedProName = pro ? `${pro.firstName} ${pro.lastName}` : '';
    if (id) {
      this.slotService.getSlotsByTaxProfessional(id).subscribe({
        next: (res: any) => {
          this.slots = res.result;  // <-- added .result assuming backend returns wrapped response
        },
        error: () => {
          this.showError('Failed to fetch slots.');
        }
      });
    }
  }

  submitSlot() {
    if (this.slotForm.invalid) {
      this.showError('Please fill in all fields.');
      return;
    }

    const { taxProfessionalId, date, startTime, endTime } = this.slotForm.value;

    const [sh] = startTime.split(':');
    const [eh] = endTime.split(':');

    const startHour = parseInt(sh, 10);
    const endHour = parseInt(eh, 10);

    if (startHour >= endHour) {
      this.showError('End time must be after start time.');
      return;
    }

    const startDateTime = new Date(date);
    startDateTime.setHours(startHour, 0, 0, 0);

    const endDateTime = new Date(date);
    endDateTime.setHours(endHour, 0, 0, 0);

    const toLocalISOString = (date: Date) => {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`;
};

const slotRequest = {
  taxProfessionalId,
  startTime: toLocalISOString(startDateTime),
  endTime: toLocalISOString(endDateTime)
};


    if (this.isEditMode && this.editSlotId !== null) {
      // <-- Added update slot logic for edit mode
      this.slotService.updateSlot(this.editSlotId, slotRequest).subscribe({
        next: () => {
          this.showSuccess('Slot updated successfully!');
          this.resetSlotForm();
          this.onTaxProfessionalChange(taxProfessionalId);
        },
        error: () => {
          this.showError('Failed to update slot.');
        }
      });
    } else {
      this.slotService.generateSlots(slotRequest).subscribe({
        next: () => {
          this.showSuccess('Slots generated successfully!');
          this.resetSlotForm();
          this.onTaxProfessionalChange(taxProfessionalId);
        },
        error: () => {
          this.showError('Failed to generate slots.');
        }
      });
    }
  }

  editSlot(slot: Slot) {
    this.isEditMode = true;
    this.editSlotId = slot.id;
    const date = new Date(slot.startTime);
    const dateStr = date.toISOString().split('T')[0]; // <-- added format for date input binding
    const formatTime = (d: Date) =>
      `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;

    this.slotForm.patchValue({
      taxProfessionalId: slot.taxProfessionalId,
      date: dateStr,            // <-- changed from Date obj to ISO date string for <input type="date">
      startTime: formatTime(new Date(slot.startTime)),
      endTime: formatTime(new Date(slot.endTime))
    });
  }

  deleteSlot(id: number) {
    this.slotService.deleteSlot(id).subscribe({
      next: () => {
        this.showSuccess('Slot deleted successfully!');
        const taxProId = this.slotForm.get('taxProfessionalId')?.value;
        if (taxProId) {
          this.onTaxProfessionalChange(taxProId);
        }
      },
      error: () => {
        this.showError('Failed to delete slot.');
      }
    });
  }

  resetSlotForm() {
    const selectedTaxPro = this.slotForm.get('taxProfessionalId')?.value;
    this.slotForm.reset({ taxProfessionalId: selectedTaxPro });
    this.isEditMode = false;
    this.editSlotId = null;
  }

  trackById(index: number, item: any) {
    return item.id;
  }

  private showSuccess(message: string) {
    this.successMessage = message;
    this.errorMessage = null;
    console.log(this.successMessage);
    setTimeout(() => (this.successMessage = null), 3000);
  }

  private showError(message: string) {
    this.errorMessage = message;
    this.successMessage = null;
    setTimeout(() => (this.errorMessage = null), 3000);
  }
}
