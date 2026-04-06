import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

import { FormErrorMessageDirective } from '../../../../core/directives/form-error-message.directive';
import { CustomFormValidatorService } from '../../../../core/services/custom-form-validator.service';
import { FeaturesE } from '../../../features.types';
import { NewUserI } from '../../auth.types';

import { AuthService } from './../../services/auth.service';

@Component({
  selector: 'app-register-form',
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatInput,
    MatLabel,
    MatError,
    FormErrorMessageDirective,
  ],
  templateUrl: './register-form.html',
  styleUrl: './register-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterForm {
  customFormValidatorService = inject(CustomFormValidatorService);
  authService = inject(AuthService);
  router = inject(Router);
  snackBar = inject(MatSnackBar);

  registerForm = new FormGroup(
    {
      username: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(8)]),
      confirmPassword: new FormControl('', [Validators.required, Validators.minLength(8)]),
    },
    [this.customFormValidatorService.isMatch('password', 'confirmPassword')],
  );

  onSubmit(): void {
    if (this.registerForm.invalid) {
      return;
    }

    const newUserData: NewUserI = {
      username: this.registerForm.value.username ?? '',
      email: this.registerForm.value.email ?? '',
      password: this.registerForm.value.password ?? '',
    };

    this.authService.register(newUserData).subscribe({
      next: () => {
        this.snackBar.open('User registered successfully', 'Close', {
          duration: 3000,
          panelClass: 'snackbar-success',
        });
        this.registerForm.reset();
        this.authService.login(newUserData).subscribe({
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
      },
      error: (error) => {
        this.snackBar.open(error.message, 'Close', {
          duration: 3000,
          panelClass: 'snackbar-error',
        });
        this.registerForm.reset();
        this.registerForm.updateValueAndValidity();
      },
    });
  }
}
