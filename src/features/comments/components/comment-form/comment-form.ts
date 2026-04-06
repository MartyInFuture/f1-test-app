import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';

import { FormErrorMessageDirective } from '../../../../core/directives/form-error-message.directive';
import { AuthService } from '../../../auth/services/auth.service';
import { CommentEntityType, CommentI } from '../../comments.types';
import { CommentService } from '../../sercives/comment.service';

@Component({
  selector: 'app-comment-form',
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatInput,
    MatLabel,
    MatButton,
    MatIcon,
    FormErrorMessageDirective,
    MatError,
  ],
  templateUrl: './comment-form.html',
  styleUrl: './comment-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommentForm {
  entityId = input.required<string>();
  entityType = input.required<CommentEntityType>();
  commentService = inject(CommentService);
  authService = inject(AuthService);

  commentForm = new FormGroup({
    message: new FormControl('', [Validators.required]),
  });

  onSubmit(): void {
    if (this.commentForm.invalid) {
      return;
    }
    const comment: CommentI = {
      id: crypto.randomUUID(),
      message: this.commentForm.value.message ?? '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      authorId: this.authService.currentUser()?.id ?? '',
      entityId: this.entityId(),
      entityType: this.entityType(),
    };

    this.commentService.addComment(comment);
  }
}
