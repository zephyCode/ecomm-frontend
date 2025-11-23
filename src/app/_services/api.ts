import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Product } from '../_models/product';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private http = inject(HttpClient);
  private API_URL = 'http://localhost:8080';

  getProducts(): Observable<Product[]> {
    return this.http.get<any[]>(`${this.API_URL}/api/products`).pipe(
      map((items) => 
        items.map((item) => ({
          id: item.id,
          name: item.name,
          description: item.description,
          price: item.price,
          quantity: item.stock_quantity,
          category: item.category,
          img: item.img_url,
          created: item.created_at,
          updated: item.updated_at
        }))
      )
    );
  }
}
