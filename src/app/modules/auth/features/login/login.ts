import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { ApiService } from '../../../../common/Services/Auth.service';
import { LoginRequestDto } from '../../../../common/dtos/LoginRequestDto';
import { LoginResponseDto } from '../../../../common/dtos/LoginResponseDto';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: false
})
export class Login implements OnInit {
  loginForm!: FormGroup;
  hideContent: boolean = true;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private apiService: ApiService,
    private cookieService: CookieService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const loginData: LoginRequestDto = this.loginForm.value;

    this.apiService.loginUser(loginData).subscribe({
      next: (res: any) => {
        res=res.result;
        console.log('Login success:', res);

        
        localStorage.setItem('accessToken', res.accessToken);
        localStorage.setItem('refreshToken', res.refreshToken);
        localStorage.setItem('userId', res.userId.toString());
        localStorage.setItem('userType', res.userType);
        localStorage.setItem('email', res.email);
        
        if (res.userType === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else if (res.userType === 'USER') {
          this.router.navigate(['/user/userdashboard']);
        } else {
          this.errorMessage = 'Unknown user role';
        }
      },
      error: (err) => {
        console.error('Login failed:', err);
        this.errorMessage = 'Login failed. Please check your credentials.';
      }
    });
  }
}
