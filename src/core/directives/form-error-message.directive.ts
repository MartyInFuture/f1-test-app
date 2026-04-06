import { Directive, effect, input, signal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { merge } from 'rxjs';

import { ERROR_MESSAGES } from '../configs/form-error-messages.config';

@Directive({
  selector: '[appFormErrorMessage]',
  standalone: true,
  host: {
    '[textContent]': 'errorMessage()',
  },
})
export class FormErrorMessageDirective {
  controlName = input<string>();
  form = input<FormGroup>();

  errorMessage = signal<string>('');

  constructor() {
    effect((onCleanup) => {
      const control = this.form()?.get(this.controlName() ?? '');

      if (!control) return;

      const updateErrorSignal = () => {
        if (control.errors) {
          const error = Object.entries(control.errors)[0];
          const messageFn = ERROR_MESSAGES[error[0]];

          this.errorMessage.set(messageFn ? messageFn(error[1]) : 'Invalid field');
        } else {
          this.errorMessage.set('');
        }
      };

      updateErrorSignal();

      const sub = merge(control.statusChanges, control.valueChanges).subscribe(() => {
        updateErrorSignal();
      });

      onCleanup(() => sub.unsubscribe());
    });
  }
}
