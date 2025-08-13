import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environment';

@Injectable({
  providedIn: 'root'
})
export class SlotService {
  private baseUrl = `${environment.apiBaseUrl}/v1/Slot`;


  constructor(private http: HttpClient) {}

  
  generateSlots(slotData: {
    taxProfessionalId: number;
    startTime: string; // ISO string
    endTime: string;   // ISO string
    isBooked?: boolean;
  }): Observable<string> {
    return this.http.post(`${this.baseUrl}/generate`, slotData, { responseType: 'text' });
  }


  getSlotsByTaxProfessional(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/byTaxPro/${id}`);
  }

 
  updateSlot(slotId: number, slot: any): Observable<string> {
    return this.http.put(`${this.baseUrl}/update/${slotId}`, slot, { responseType: 'text' });
  }


  deleteSlot(slotId: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/delete/${slotId}`, { responseType: 'text' });
  }
}
