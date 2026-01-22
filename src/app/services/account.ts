import { Injectable } from '@angular/core';
import { Account, AccountResponse } from '../models/clientModel';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly baseUrl = 'http://localhost:8081/api/client-account';

  constructor(private http: HttpClient) {}

  createAccount(account: Account): Observable<AccountResponse> {
    return this.http.post<AccountResponse>(this.baseUrl, account);
  }
}
