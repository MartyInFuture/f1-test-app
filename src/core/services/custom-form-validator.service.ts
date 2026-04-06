import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class CustomFormValidatorService {
  isMatch(controlName: string, matchingControlName: string): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const control = formGroup.get(controlName);
      const matchingControl = formGroup.get(matchingControlName);

      if (!control || !matchingControl) return null;

      if (control.value !== matchingControl.value) {
        matchingControl.setErrors({ ...matchingControl.errors, isMatch: true });
        return { isMatch: true };
      } else {
        if (matchingControl.hasError('isMatch')) {
          delete matchingControl.errors?.['isMatch'];

          if (!Object.keys(matchingControl.errors || {}).length) {
            matchingControl.setErrors(null);
          } else {
            matchingControl.setErrors(matchingControl.errors);
          }
        }
        return null;
      }
    };
  }
}
