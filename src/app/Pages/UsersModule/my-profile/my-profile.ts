import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { UsersService } from '../../../Services/Users/users-service';
import { Auth } from '../../../Services/Auth/auth';
import { ApiResponse } from '../../../Models/Api-response.model';
import { UsersResponse } from '../../../Models/Users-response.model';
import { ChangePassword } from '../../../Models/vm_changepassword';

@Component({
  selector: 'app-my-profile',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './my-profile.html',
  styleUrl: './my-profile.css'
})
export class MyProfile {
  constructor(public usersService: UsersService, public auth: Auth) { }
  errorMessage: string = '';
  loading: boolean = false;
  router = inject(Router);
  Userobj: UsersResponse = {} as UsersResponse;
  changePasswordObj: ChangePassword = {} as ChangePassword;


  userId: string = ''; // ممكن تاخده من الـ localStorage بعد اللوجن

  showPassword: boolean = false;
  password: string = '';
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  ngOnInit(): void {
    // Get UserId from TOKEN
    const token = this.auth.getToken();
    this.userId = token ? (this.auth.getUserIdFromToken(token) ?? "") : "";

    if (this.userId) {
      this.usersService.getUserById(this.userId).subscribe({
        next: (response: ApiResponse<UsersResponse>) => {
          if (response._ResponseCode === 200 && response.data !== null)
            this.Userobj = response.data;
          this.uploadedImageUrl = 'https://localhost:7258' + response.data?.profileImageUrl;
          console.log(this.Userobj);
        }
      });


    }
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


  editUserPassword() {


    if (!this.changePasswordObj.oldPassword || !this.changePasswordObj.newPassword || !this.changePasswordObj.ConfirmNewPassword) {
      this.errorMessage = 'Old password, new password, and confirmation are required.';
      return;
    }

    if (this.changePasswordObj.newPassword !== this.changePasswordObj.ConfirmNewPassword) {
      this.errorMessage = 'New password and confirmation do not match.';
      return;
    }

    this.usersService.ChangeUserPassword({
      OldPassword: this.changePasswordObj.oldPassword,
      NewPassword: this.changePasswordObj.newPassword
    }).subscribe({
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

  selectedFile: File | null = null;
  uploadedImageUrl: string | null = null;


  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadImage() {
    if (!this.selectedFile || !this.userId) return;

    this.usersService.uploadProfileImage(this.userId, this.selectedFile)
      .subscribe({
        next: (res) => {
          if (res._ResponseCode === 200) {
            this.uploadedImageUrl = 'https://localhost:7258' + res.data.imageUrl;
            alert('Image uploaded successfully!');
          }
        },
        error: (err) => console.error('Upload error:', err)
      });
  }

}
