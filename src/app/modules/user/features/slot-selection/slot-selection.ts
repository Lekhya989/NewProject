// src/app/components/slot-selection/slot-selection.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { UserService } from '../../../../common/Services/User.service';
import { TaxProfessional } from '../../../../common/dtos/TaxProfessional-Dto';
import { Slot } from '../../../../common/dtos/Slot-Dto';

@Component({
  selector: 'slot-selection',
  templateUrl: './slot-selection.html',
  styleUrls: ['./slot-selection.css'],
  standalone: false
})
export class SlotSelection implements OnInit {
  slotForm!: FormGroup;
  taxPros: TaxProfessional[] = [];
  availableSlots: Slot[] = [];
  selectedTaxPro: TaxProfessional | null = null;
  loading: boolean = false;

  constructor(private fb: FormBuilder, private api: UserService) {}

  ngOnInit(): void {
    this.slotForm = this.fb.group({
      taxProfessionalId: ['']
    });

    this.loading = true;
    this.api.getTaxProfessionals().subscribe({
      next: (res: any) => {
        const list = res?.result ?? [];
        this.taxPros = list.map((pro: any) => ({
        ...pro,
      smbCertified: this.normalizeBoolean(pro.smbCertified),
      speaksSpanish: this.normalizeBoolean(pro.speaksSpanish)
      }));
        this.loading = false;
      },
      error: () => {
        console.error('Failed to load professionals');
        this.loading = false;
      }
    });
  }

  onTaxProSelect(): void {
    const id = this.slotForm.value.taxProfessionalId;

    if (id) {
      this.selectedTaxPro = this.taxPros.find(p => p.id === id) || null;

      if (this.selectedTaxPro) {
        this.selectedTaxPro.smbCertified = this.normalizeBoolean(this.selectedTaxPro.smbCertified);
        this.selectedTaxPro.speaksSpanish = this.normalizeBoolean(this.selectedTaxPro.speaksSpanish);
      }

      this.loading = true;
      this.api.getSlotsByTaxPro(id).subscribe({
      next: (res: any) => {
        const list: Slot[] = res?.result ?? [];
      this.availableSlots = list.filter(s => !s.isBooked);
    },
    error: () => {
    console.error('Failed to fetch slots');
    this.loading = false;
  }
});

    } else {
      this.selectedTaxPro = null;
      this.availableSlots = [];
    }
  }

  normalizeBoolean(value: any): boolean {
    return value === true || value === 'true' || value === 1 || value === '1';
  }

  bookSlot(slotId: number): void {
    const payload = { slotId };
    console.log('Booking payload:', payload);

    this.api.createBooking(payload).subscribe({
      next: () => {
        alert('Booking request submitted! Awaiting admin approval.');
        this.onTaxProSelect(); // Refresh slots
      },
      error: () => alert('Failed to book slot.')
    });
  }
}
