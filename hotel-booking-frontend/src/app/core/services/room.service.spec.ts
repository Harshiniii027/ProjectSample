import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking } from '../../shared/models/models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private apiUrl = `${environment.apiUrl}/Bookings`;

  constructor(private http: HttpClient) {}

  create(data: any): Observable<Booking> {
    return this.http.post<Booking>(this.apiUrl, data);
  }

  getHistory(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/history`);
  }

  getById(id: number): Observable<Booking> {
    return this.http.get<Booking>(`${this.apiUrl}/${id}`);
  }

  rebook(id: number): Observable<Booking> {
    return this.http.post<Booking>(`${this.apiUrl}/${id}/rebook`, {});
  }

  cancel(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}