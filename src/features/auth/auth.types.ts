export interface NewUserI {
  username: string;
  email: string;
  password: string;
}

export interface UserI extends NewUserI {
  id: string;
  createdAt: string;
  updatedAt: string;
}
