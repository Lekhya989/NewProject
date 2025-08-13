import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginRequestDto } from '../dtos/LoginRequestDto';
import { LoginResponseDto } from '../dtos/LoginResponseDto';
import { Observable, of } from 'rxjs'; // Import 'of' for the new Observable
import { RegisterRequestDto } from '../dtos/RegisterUserDto';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:5155/api/v1';

  constructor(private http: HttpClient, private router: Router) {}

  // Login API
  loginUser(data: LoginRequestDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(`${this.baseUrl}/User/Login`, data);
  }

  // Register API
  registerUser(data: RegisterRequestDto): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/User/Create`, data);
  }

  // Logout (clear storage)
  logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userType");
    localStorage.removeItem("refreshToken");
    this.router.navigate(['/login']); // Optional: navigate to login page after logout
  }

  // Refresh Token API
  // In src/app/Services/Auth.service.ts
// ...
refreshToken(): Observable<any> {
    const refreshToken = localStorage.getItem("refreshToken");
    const accessToken = localStorage.getItem("accessToken");

    if (!refreshToken || !accessToken) {
      // You should log out the user here as there's no valid token pair
      return of(null);
    }

    return this.http.post<any>(
      `${this.baseUrl}/User/RefreshToken`,
      { 
        refreshToken: refreshToken,
        accessToken: accessToken 
      }
    );


}

public getAccessToken(): string | null {
  return localStorage.getItem('accessToken');
}

public getRefreshToken(): string | null {
  return localStorage.getItem('refreshToken');
}

public saveTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
}

}