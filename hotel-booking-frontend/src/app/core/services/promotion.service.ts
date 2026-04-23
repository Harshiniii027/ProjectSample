import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Promotion } from 'src/app/shared/models/model';

@Injectable({ providedIn: 'root' })
export class PromotionService {
  private apiUrl = `${environment.apiUrl}/Promotions`;

  constructor(private http: HttpClient) {}

  getAllActive(): Observable<Promotion[]> {
    return this.http.get<Promotion[]>(this.apiUrl).pipe(
      map(response => response as Promotion[] || [])
    );
  }

  validate(code: string, subtotal: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/validate?code=${code}&subtotal=${subtotal}`);
  }

  create(data: any): Observable<Promotion> {
    return this.http.post<Promotion>(this.apiUrl, data);
  }

  update(id: number, data: any): Observable<Promotion> {
    return this.http.put<Promotion>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}