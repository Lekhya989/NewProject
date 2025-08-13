import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BookingDetailsDto } from '../../common/dtos/booking-details';
import { environment } from '../../../environment';
import { TaxProfessional } from '../dtos/TaxProfessional-Dto';
import { Slot } from '../dtos/Slot-Dto';
import { CreateBookingDto } from '../dtos/CreateBookings';


@Injectable({
  providedIn: 'root'
})
export class UserService {
//   private baseUrl = 'http://localhost:5155/api/v2/Booking';
  private baseUrlV=`${environment.apiBaseUrl}/v2/Booking`
   private baseUrl = `${environment.apiBaseUrl}/v1/Slot`
    private taxProUrl = `${environment.apiBaseUrl}/v1/TaxProfessional`;
  private slotUrl = `${environment.apiBaseUrl}/v1/Slot`;
  private bookingUrl = `${environment.apiBaseUrl}/v2/Booking`;

  constructor(private http: HttpClient) {}

  
  getMyBookings(): Observable<any> {
    console.log();
    return this.http.get(`${this.baseUrlV}/my?pageNumber=1&pageSize=10`);
  }

   cancelBooking(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrlV}/${id}`);
  }

  getTaxProfessionals(): Observable<TaxProfessional[]> {
    return this.http.get<TaxProfessional[]>(`${this.taxProUrl}/getAll`);
  }

  /** Get available slots for a tax professional */
  getSlotsByTaxPro(taxProId: number): Observable<Slot[]> {
    return this.http.get<Slot[]>(`${this.slotUrl}/byTaxPro/${taxProId}`);
  }

  /** Create a booking for a selected slot */
  createBooking(dto: CreateBookingDto): Observable<any> {
    return this.http.post(`${this.bookingUrl}`, dto);
  }
}



