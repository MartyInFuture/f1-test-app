import { AsyncPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { switchMap } from 'rxjs';

import { AuthService } from '../../../auth/services/auth.service';
import { CommentI } from '../../comments.types';
import { CommentService } from '../../sercives/comment.service';

@Component({
  selector: 'app-comment-item',
  imports: [
    AsyncPipe,
    MatIcon,
    DatePipe,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './comment-item.html',
  styleUrl: './comment-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommentItem {
  comment = input.required<CommentI>();
  authService = inject(AuthService);
  commentService = inject(CommentService);

  commentAuthor$ = toObservable(this.comment).pipe(
    switchMap((comment) => this.authService.getUserById(comment.authorId)),
  );

  isOwner = computed(() => this.comment().authorId === this.authService.currentUser()?.id);

  isEdited = computed(() => {
    const { createdAt, updatedAt } = this.comment();
    return updatedAt && updatedAt !== createdAt;
  });

  isEditing = signal(false);
  editControl = new FormControl('', [Validators.required]);

  onEdit(): void {
    this.editControl.setValue(this.comment().message);
    this.isEditing.set(true);
  }

  onCancelEdit(): void {
    this.isEditing.set(false);
  }

  onSaveEdit(): void {
    if (this.editControl.invalid) return;

    const newText = this.editControl.value?.trim() ?? '';

    if (newText && newText !== this.comment().message) {
      const updatedComment: CommentI = {
        ...this.comment(),
        message: newText,
        updatedAt: new Date().toISOString(),
      };
      this.commentService.updateComment(updatedComment);
    }

    this.isEditing.set(false);
  }

  onDelete(): void {
    this.commentService.removeComment(this.comment().id);
  }
}
