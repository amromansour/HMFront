import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { UsersService } from '../../../Services/Users/users-service';
import { Auth } from '../../../Services/Auth/auth';
import { ApiResponse } from '../../../Models/Api-response.model';
import { VmNewUser } from '../../../Models/Vm-NewUser.model';

@Component({
  selector: 'app-new-user',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './new-user.html',
  styleUrl: './new-user.css'
})
export class NewUser {
  constructor(public usersService: UsersService, public auth: Auth) { }
  UserRoles: string[] = [];
  errorMessage: string = '';
  loading: boolean = false;
  router = inject(Router);

  NewUserobj: VmNewUser = {} as VmNewUser;

  ngOnInit(): void {
    this.auth.getAllRoles().subscribe(response => {
      this.UserRoles = response.data ?? [];
    });
  }

  showPassword: boolean = false;
  password: string = '';

  togglePassword() {
    this.showPassword = !this.showPassword;
  }


  Newuser() {
    this.loading = true;
    this.errorMessage = '';
    this.auth.register(this.NewUserobj)
      .subscribe({
        next: (response: ApiResponse<any>) => {
          this.loading = false;

          if (response._ResponseCode === 200) {
            alert(`${this.NewUserobj.FullName} , Has Been Created Successfully!`);
            // أو تقدر تستخدم:
            this.router.navigate(['/Users']);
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
}
