export enum CommentEntityType {
  season = 'season',
}

export interface CommentI {
  id: string;
  message: string;
  createdAt: string;
  updatedAt: string;
  authorId: string;
  entityId: string;
  entityType: CommentEntityType;
}
