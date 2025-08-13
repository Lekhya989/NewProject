import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CreateTaxProfessionalDto } from '../../../../common/dtos/create-taxprofessionalDto';
import { AdminService } from '../../../../common/Services/Admin.service';
import { TaxProfessional } from '../../../../common/dtos/TaxProfessional-Dto';

@Component({
  selector: 'taxpros',
  standalone: false,
  templateUrl: './taxpros.html',
  styleUrl: './taxpros.css',
})
export class Taxpros implements OnInit {
  displayedColumns: string[] = [
    'firstName', 'lastName', 'email', 'phoneNumber',
    'speaksSpanish', 'smbCertified', 'actions'
  ];

  taxProForm!: FormGroup;
  taxPros: TaxProfessional[] = [];
  showForm = false;
  isEditMode = false;
  editId: number | null = null;

  constructor(private fb: FormBuilder, private adminService: AdminService) {}

  ngOnInit(): void {
    this.initializeForm();
    this.fetchTaxProfessionals();
  }

  initializeForm() {
    this.taxProForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', Validators.required],
      speaksSpanish: [false, Validators.required],
      smbCertified: [false, Validators.required]
    });
  }

  fetchTaxProfessionals() {
    this.adminService.getTaxProfessionals().subscribe({
      next: (data:any) => {
        console.log('Raw response from backend:', data);
        this.taxPros = data.result as TaxProfessional[];
      },
      error: () => {
        alert('Failed to load tax professionals');
      }
    });
  }
 submitTaxPro() {
  if (this.taxProForm.invalid) {
    alert('Please fill all fields correctly.');
    return;
  }
  
  const formValue = this.taxProForm.value;

  const dto: any = {
    firstName: formValue.firstName,
    lastName: formValue.lastName,
    email: formValue.email,
    phoneNumber: formValue.phoneNumber,
    speaksSpanish: formValue.speaksSpanish === true || formValue.speaksSpanish === 'true',
    smbCertified: formValue.smbCertified === true || formValue.smbCertified === 'true',
  };

  const request = this.isEditMode && this.editId !== null
    ? this.adminService.updateTaxProfessional(this.editId, dto)
    : this.adminService.createTaxProfessional(dto);

  request.subscribe({
    next: () => {
      alert(this.isEditMode ? 'Updated successfully' : 'Added successfully');
      this.resetForm();
      this.fetchTaxProfessionals();
    },
    error: (err) => {
      console.error('Error creating/updating tax pro:', err);
      alert(this.isEditMode ? 'Update failed' : 'Add failed');
    }
  });
}

 editTaxPro(taxPro: any,id:any) {
  this.taxProForm.patchValue({
    firstName: taxPro.FirstName,
    lastName: taxPro.LastName,
    email: taxPro.Email,
    phoneNumber: taxPro.PhoneNumber,
    speaksSpanish: taxPro.SpeaksSpanish,
    smbCertified: taxPro.SMBCertified
  });

  this.isEditMode = true;
  this.editId = id;
  this.showForm = true;
}


  deleteTaxPro(id: number) {
    if (confirm('Are you sure you want to delete this tax professional?')) {
      this.adminService.deleteTaxProfessional(id).subscribe({
        next: () => {
          alert('Deleted successfully');
          this.fetchTaxProfessionals();
        },
        error: () => {
          alert('Delete failed');
        }
      });
    }
  }

  resetForm() {
    this.taxProForm.reset({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      speaksSpanish: false,
      smbCertified: false
    });
    this.isEditMode = false;
    this.editId = null;
    this.showForm = false;
  }

  trackById(index: number, item: any) {
    return item.Id;
  }
}
