import { Injectable } from '@angular/core';
import { Address, AddressResponse } from '../models/clientModel';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AddressService {
  private readonly baseUrl = 'http://localhost:8081/api/client-address';

  constructor(private http: HttpClient) {}

  saveAddress(address: Address): Observable<AddressResponse> {
    return this.http.post<AddressResponse>(this.baseUrl, address);
  }
}
