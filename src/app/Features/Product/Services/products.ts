import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environments } from '../../../../environments/environments';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Products {
  constructor(private httpCLient: HttpClient) {}

  getProducts(): Observable<any> {
    return this.httpCLient.get(environments.baseUrl + 'products');
  }

  getProductDetails(id: string): Observable<any> {
    return this.httpCLient.get(environments.baseUrl + `products/${id}`);
  }
}
