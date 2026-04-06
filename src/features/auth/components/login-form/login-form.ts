import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormField } from '@angular/material/form-field';
import { MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

import { FeaturesE } from '../../../features.types';
import { NewUserI } from '../../auth.types';

import { AuthService } from './../../services/auth.service';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, MatFormField, MatInput, MatLabel],
  templateUrl: './login-form.html',
  styleUrl: './login-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginForm {
  authService = inject(AuthService);
  router = inject(Router);
  snackBar = inject(MatSnackBar);
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    const loginData: Omit<NewUserI, 'username'> = {
      email: this.loginForm.value.email ?? '',
      password: this.loginForm.value.password ?? '',
    };

    this.authService.login(loginData).subscribe({
      next: () => {
        this.router.navigate([FeaturesE.home]);
      },
      error: (error) => {
        this.snackBar.open(error.message, 'Close', {
          duration: 3000,
          panelClass: 'snackbar-error',
        });
      },
    });
  }
}
