import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatCheckboxModule,
        FormsModule,
        RouterModule],
    templateUrl: './login.html',
    styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: linear-gradient(135deg, #3f51b5, #1a237e);
    }
    .login-card {
      width: 380px;
      padding: 30px;
      border-radius: 16px;
      text-align: center;
      animation: fadeInUp 0.8s ease-out;
      background: #fff;
    }
    .header {
      margin-bottom: 20px;
    }
    .logo {
      width: 60px;
      margin-bottom: 10px;
    }
    .w-full {
      width: 100%;
      margin-bottom: 16px;
    }
    .options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 10px 0 20px;
    }
    .forgot-link {
      font-size: 13px;
      text-decoration: none;
      color: #3f51b5;
    }
    .login-btn {
      width: 100%;
      padding: 12px;
      font-size: 16px;
      font-weight: 500;
    }
    .signup-text {
      margin-top: 15px;
      font-size: 14px;
    }
    .signup-text a {
      text-decoration: none;
      color: #3f51b5;
      font-weight: 500;
    }
    @keyframes fadeInUp {
      from {
        transform: translateY(40px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
    @media (max-width: 480px) {
      .login-card {
        width: 90%;
        padding: 20px;
      }
    }
  `]
})
export class LoginComponent {
    email = '';
    password = '';
    remember = false;

    auth = inject(AuthService)
    router = inject(Router);
    login() {
        this.auth.login('dummy')
        this.router.navigate(['/dashboard'])
    }
}
