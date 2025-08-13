import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment';
import { map, Observable } from 'rxjs';
import { CreateTaxProfessionalDto } from '../dtos/create-taxprofessionalDto';
import { ApiResponse } from '../dtos/api-response';
import { TaxProfessional } from '../dtos/TaxProfessional-Dto';
import { BookingDetailsDto } from '../dtos/booking-details';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private baseUrl = `${environment.apiBaseUrl}/v1/TaxProfessional`;
  private baseUrlV=`${environment.apiBaseUrl}/v2/Booking`;

  constructor(private http: HttpClient) {}

 
createTaxProfessional(dto: CreateTaxProfessionalDto): Observable<any> {
  console.log(dto);
  return this.http.post(`${this.baseUrl}/create`,  dto ); 
}

 
  getTaxProfessionals(): Observable<ApiResponse<TaxProfessional[]>> {
  return this.http.get<ApiResponse<TaxProfessional[]>>(`${this.baseUrl}/getAll`);
}

  
  getTaxProfessionalById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/get/${id}`);
  }

 
updateTaxProfessional(id: number, dto: TaxProfessional): Observable<any> {
  return this.http.put(`${this.baseUrl}/update/${id}`,  dto ); 
}

  
  deleteTaxProfessional(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${id}`);
  }

   getAllBookings(): Observable<BookingDetailsDto[]> {
    return this.http.get<BookingDetailsDto[]>(`${this.baseUrlV}/all`);
  }

  approveBooking(id: number): Observable<any> {
    return this.http.post(`${this.baseUrlV}/approve/${id}`, {});
  }

  getUpcomingBookings(): Observable<BookingDetailsDto[]> {
    return this.http.get<BookingDetailsDto[]>(`${this.baseUrlV}/Upcoming`);
  }

 getPendingBookings(): Observable<BookingDetailsDto[]> {
    return this.http.get<{ message: string; result: BookingDetailsDto[] }>(`${this.baseUrlV}/Pending`)
      .pipe(map(res => res.result)); 
  }
}


