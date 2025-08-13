import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../../common/Services/Auth.service';
import { RegisterRequestDto } from '../../../../common/dtos/RegisterUserDto';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
@Component({
  selector: 'register',
  standalone:false,
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  hideContent: boolean = true;
  hideConfirmPassword: boolean = true;
  registerForm: FormGroup;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private apiService: ApiService
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobileNumber: ['', Validators.required],
      userType: ['USER'],
      password: ['', [Validators.required,Validators.minLength(6)]],
      cpassword: ['', Validators.required],
    },{validators:this.checkPassword});
  }

  registerUser() {
    this.errorMessage = null;
    this.successMessage = null;

    this.registerForm.markAllAsTouched();

    if (this.registerForm.valid) {
      const { password, cpassword, ...rest } = this.registerForm.value;

     

      const userDto: RegisterRequestDto = {
        ...rest,
        password
      };

      this.apiService.registerUser(userDto).subscribe({
        next: () => {
          this.successMessage = 'Registration successful! Redirecting to login...';
          console.log(this.successMessage);
          setTimeout(() => this.router.navigateByUrl('/auth/login'), 2000);
        },
        error: (err) => {
          console.error('Register error:', err);
          this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
        }
      });
    } else {
      this.errorMessage = 'Please fill in all required fields.';
    }
  }

  checkPassword(control: AbstractControl) {
    return control.get('password')?.value === control.get('cpassword')?.value ? null : { mismatch: true };
  }
}
