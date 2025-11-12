import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { UsersService } from '../../../Services/Users/users-service';
import { Auth } from '../../../Services/Auth/auth';
import { ApiResponse } from '../../../Models/Api-response.model';
import { UsersResponse } from '../../../Models/Users-response.model';

@Component({
  selector: 'app-edit-user',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './edit-user.html',
  styleUrl: './edit-user.css'
})
export class EditUser {
  constructor(public usersService: UsersService, public auth: Auth) { }
  errorMessage: string = '';
  loading: boolean = false;
  router = inject(Router);
  Userobj: UsersResponse = {} as UsersResponse;


  UserRoles: string[] = [];


  showPassword: boolean = false;
  password: string = '';
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  ngOnInit(): void {
    // Get UserId from URL
    const urlSegments = this.router.url.split('/');
    const userId = urlSegments[urlSegments.length - 1];
    this.usersService.getUserById(userId).subscribe({
      next: (response: ApiResponse<UsersResponse>) => {
        if (response._ResponseCode === 200 && response.data !== null)
          this.Userobj = response.data;
        console.log(this.Userobj);
      }
    });

    this.auth.getAllRoles().subscribe(response => {
      this.UserRoles = response.data ?? [];
    });
  }

  EditUser() {
    this.usersService.EditUser(this.Userobj).subscribe({
      next: (response: ApiResponse<any>) => {
        this.loading = false;

        if (response._ResponseCode === 200) {
          alert(`${this.Userobj.fullName} , Has Been Edited Successfully!`);
          // أو تقدر تستخدم:
          // this.router.navigate(['/Users']);
        } else {
          this.errorMessage = response.message || 'Server error : Creation failed ';
        }
      },
      error: (err) => {
        this.loading = false;
        console.error('Creation error:', err.error);
        if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server. Please try again later.';
        } else {
          this.errorMessage = err.error?.message || 'Client error : Creation failed';
        }
      }
    });
  }

  editUserRole() {
    if (!this.Userobj.id || !this.Userobj.role) {
      this.errorMessage = 'User ID or role is missing.';
      return;
    }
    this.usersService.EditUserRole({ UserId: this.Userobj.id as string, Role: this.Userobj.role as string }).subscribe({
      next: (response: ApiResponse<any>) => {
        this.loading = false;

        if (response._ResponseCode === 200) {
          alert(`${this.Userobj.fullName} , Has Been Edited Successfully!`);
          // أو تقدر تستخدم:
          //this.router.navigate(['/Users']);
        } else {
          this.errorMessage = response.message || 'Server error : Creation failed ';
        }
      },
      error: (err) => {
        this.loading = false;
        console.error('Creation error:', err.error);
        if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server. Please try again later.';
        } else {
          this.errorMessage = err.error?.message || 'Client error : Creation failed';
        }
      }
    });

  }
  editUserPassword() {
    if (!this.Userobj.id || !this.Userobj.password) {
      this.errorMessage = 'User ID or password is missing.';
      return;
    }
    this.usersService.EditUserPassword({ UserId: this.Userobj.id as string, Password: this.Userobj.password }).subscribe({
      next: (response: ApiResponse<any>) => {
        this.loading = false;

        if (response._ResponseCode === 200) {
          alert(`${this.Userobj.fullName} , Password Has Been Edited Successfully!`);
          // أو تقدر تستخدم:
          //this.router.navigate(['/Users']);
        } else {
          this.errorMessage = response.message || 'Server error : Creation failed ';
        }
      },
      error: (err) => {
        this.loading = false;
        console.error('password modification error:', err.error);
        if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server. Please try again later.';
        } else {
          this.errorMessage = err.error?.message || 'Client error : password modification failed';
        }
      }
    });

  }

}
