import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl =
    'https://6b154e85aa93651fbc365735.mockapi.io/orders';

  constructor(private http: HttpClient) {}

  placeOrder(order: any): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      order
    );

  }

}