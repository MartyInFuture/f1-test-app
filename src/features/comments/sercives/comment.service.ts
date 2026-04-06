import { inject, Injectable, signal } from '@angular/core';

import { LocalStorageService } from '../../../core/services/local-storage.service';
import { CommentI } from '../comments.types';

@Injectable({
  providedIn: 'root',
})
export class CommentService {
  private localStorageService = inject(LocalStorageService);

  private _comments = signal<CommentI[]>(this.getCommentsFromLocalStorage());

  comments = this._comments.asReadonly();

  private getCommentsFromLocalStorage(): CommentI[] {
    const comments = this.localStorageService.getItem('comments');
    return Array.isArray(comments) ? comments : [];
  }

  filteredCommentsByEntityId(entityId: string) {
    const comments = this.comments();
    return comments.filter((comment) => comment.entityId === entityId);
  }

  addComment(comment: CommentI): void {
    this._comments.update((prev) => [...prev, comment]);
    this.saveToStorage();
  }

  removeComment(id: string): void {
    this._comments.update((prev) => prev.filter((c) => c.id !== id));
    this.saveToStorage();
  }

  updateComment(comment: CommentI): void {
    this._comments.update((prev) => prev.map((c) => (c.id === comment.id ? comment : c)));
    this.saveToStorage();
  }

  private saveToStorage(): void {
    this.localStorageService.setItem('comments', this._comments());
  }
}
