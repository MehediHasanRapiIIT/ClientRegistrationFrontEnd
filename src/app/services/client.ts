import { Injectable } from '@angular/core';
import { ClientDetails, ClientDetailsResponse, ClientRequest, ClientResponse } from '../models/clientModel';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Client {
  private readonly baseUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  createClient(clientName: string): Observable<ClientResponse> {
    const request: ClientRequest = { clientName };
    return this.http.post<ClientResponse>(`${this.baseUrl}/clients`, request);
  }

  saveClientDetails(clientDetails: ClientDetails): Observable<ClientDetailsResponse> {
    return this.http.post<ClientDetailsResponse>(`${this.baseUrl}/client-details`, clientDetails);
  }
}
