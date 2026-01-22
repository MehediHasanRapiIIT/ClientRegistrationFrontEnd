import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Country, District, Division } from '../models/clientModel';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Lookup {
  private baseUrl = 'http://localhost:8081/api/lookup';

  constructor(private http: HttpClient) {}

  getCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.baseUrl}/countries`);
  }

  getDivisions(countryId: number): Observable<Division[]> {
    return this.http.get<Division[]>(`${this.baseUrl}/divisions/${countryId}`);
  }

  getDistricts(divisionId: number): Observable<District[]> {
    return this.http.get<District[]>(`${this.baseUrl}/districts/${divisionId}`);
  }

  getThanas(districtId: number): Observable<District[]> {
    return this.http.get<District[]>(`${this.baseUrl}/thanas/${districtId}`);
  }

  getAddressTypes(): Observable<District[]> {
    return this.http.get<District[]>(`${this.baseUrl}/address-types`);
  }
}
