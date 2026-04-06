import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { CommentI } from '../../comments.types';
import { CommentItem } from '../comment-item/comment-item';

@Component({
  selector: 'app-comment-list',
  imports: [CommentItem],
  templateUrl: './comment-list.html',
  styleUrl: './comment-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommentList {
  comments = input.required<CommentI[]>();
}
