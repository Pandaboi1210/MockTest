import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface SignupPayload {
  username: string;
  email: string;
  password: string;
  olderThan16: boolean;
  agreedToTerms: boolean;
}

@Injectable({ providedIn: 'root' })
export class SignupService {
  private readonly url = `${environment.apiUrl}/signup`;

  constructor(private http: HttpClient) {}

  signup(payload: SignupPayload): Observable<unknown> {
    return this.http.post(this.url, payload);
  }
}
