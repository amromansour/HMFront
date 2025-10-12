import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../Models/Api-response.model';
import { Injectable } from '@angular/core';
import { UsersResponse } from '../../Models/Users-response.model';
import { VmNewUser } from '../../Models/Vm-NewUser.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private MainUrl = 'https://localhost:7258/api'; // Main URL of the .NET API
  private UserUrl = this.MainUrl + '/users';
  private GetAllUsersUrl = this.UserUrl + '/GetAll';
  private EditUsersUrl = this.UserUrl + '/EditUser';
  constructor(private http: HttpClient) {

  }

  //  Login method
  getAllUsers(PageDto: { PageIndex: string, PageSize: string }): Observable<ApiResponse<UsersResponse[]>> {
    return this.http.get<ApiResponse<UsersResponse[]>>(`${this.GetAllUsersUrl}`, { params: PageDto });
  }

  getUserById(userId: string): Observable<ApiResponse<UsersResponse>> {
    return this.http.get<ApiResponse<UsersResponse>>(`${this.UserUrl}/GetUser/${userId}`);
  }

  EditUser(user: UsersResponse): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.EditUsersUrl}`, user);
  }


  EditUserRole(userinfo: { UserId: string, Role: string }): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.UserUrl}/EditUserRole`, userinfo);
  }
  EditUserPassword(userinfo: { UserId: string, Password: string }): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.UserUrl}/EditUserPassword`, userinfo);
  }

  ChangeUserPassword(userinfo: { OldPassword: string, NewPassword: string }): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.UserUrl}/ChangeUserPassword`, userinfo);
  }

  uploadProfileImage(userId: string, file: File): Observable<ApiResponse<any>> {
    const formData = new FormData();
    formData.append('userId', userId);
    formData.append('profileImage', file);
    console.log(formData);
    return this.http.post<ApiResponse<any>>(`${this.UserUrl}/UploadProfileImage`, formData);
  }
}
