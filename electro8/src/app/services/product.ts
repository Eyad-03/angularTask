import { HttpClient } from "@angular/common/http";
import { Product } from "../models/product";
import { Observable } from "rxjs";
import { Injectable } from "@angular/core";

@Injectable
(
    {
        providedIn:"root"
    }
)


export class ProductService {

  private apiUrl = 'https://6b154e85aa93651fbc365735.mockapi.io/products';

 constructor(private http:HttpClient){}

  getProducts(): Observable<Product[]> {

    return this.http.get<Product[]>(this.apiUrl);

  }

  getProductById(id: string): Observable<Product> {

    return this.http.get<Product>(
      `${this.apiUrl}/${id}`
    );

  }



}
