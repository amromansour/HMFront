import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../Models/Api-response.model';
import { LoginResponse } from '../../Models/Login-response.model';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private MainUrl = 'https://localhost:7258/api'; // Main URL of the .NET API
  private AuthUrl = this.MainUrl + '/Auth'; // Authentication endpoint
  private UserUrl = this.MainUrl + '/users'; // User-related endpoint (اختياري)
  constructor(private http: HttpClient) {

  }

  //  Login method
  login(credentials: { UserName: string, Password: string }): Observable<ApiResponse<LoginResponse>> {
    return this.http.post<ApiResponse<LoginResponse>>(`${this.AuthUrl}/Login`, credentials);
  }

  // Register method (اختياري)
  register(data: any): Observable<any> {
    return this.http.post(`${this.UserUrl}/UserRegister`, data);
  }

  //  Logout (لو بتتعامل مع توكن)
  logout() {
    localStorage.removeItem('token');
  }

  //  Save token
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  saveRefreshToken(token: string) {
    localStorage.setItem('refreshToken', token);
  }

  //  Get token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  //  Get refresh token
  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

}
