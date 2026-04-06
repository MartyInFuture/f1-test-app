import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { CommentEntityType } from '../../comments.types';
import { CommentService } from '../../sercives/comment.service';
import { CommentForm } from '../comment-form/comment-form';
import { CommentList } from '../comment-list/comment-list';

@Component({
  selector: 'app-comment-section',
  imports: [CommentForm, CommentList],
  templateUrl: './comment-section.html',
  styleUrl: './comment-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommentSection {
  entityId = input.required<string>();
  entityType = input.required<CommentEntityType>();

  private commentService = inject(CommentService);

  comments = computed(() => {
    return this.commentService.filteredCommentsByEntityId(this.entityId());
  });
}
