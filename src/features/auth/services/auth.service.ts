import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';

import { LocalStorageService } from '../../../core/services/local-storage.service';
import { FeaturesE } from '../../features.types';
import { NewUserI, UserI } from '../auth.types';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private localStorageService = inject(LocalStorageService);
  private router = inject(Router);

  currentUser = signal<UserI | null>(null);

  constructor() {
    this.getCurrentUser().subscribe((user) => {
      this.currentUser.set(user ?? null);
    });
  }

  getCurrentUser(): Observable<UserI | null> {
    const currentUserId = this.localStorageService.getItem('currentUserId');

    if (!currentUserId) {
      return of(null);
    }

    const users = this.localStorageService.getItem('users');
    if (!users || !(users instanceof Array)) {
      return of(null);
    }
    const user = users?.find((user: UserI) => user.id === currentUserId);

    return of(user ?? null);
  }

  getUserById(id: string): Observable<UserI | null> {
    const users = this.localStorageService.getItem('users');
    if (!users || !(users instanceof Array)) {
      return of(null);
    }
    const user = users?.find((user: UserI) => user.id === id);
    return of(user ?? null);
  }

  register(userData: NewUserI): Observable<UserI> {
    if (this.isUserExists(userData.email)) {
      return throwError(() => new Error('User already exists'));
    }

    const user: UserI = {
      ...userData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const existingUsers = this.localStorageService.getItem('users');
    const users = Array.isArray(existingUsers) ? existingUsers : [];
    this.localStorageService.setItem('users', [...users, user]);

    return of(user);
  }

  isUserExists(email: string): boolean {
    const users = this.localStorageService.getItem('users');
    if (!users || !(users instanceof Array)) {
      return false;
    }
    return users.find((user: UserI) => user.email === email) !== undefined;
  }

  login(userData: Omit<NewUserI, 'username'>): Observable<UserI> {
    const users = this.localStorageService.getItem('users');
    if (!users) {
      return throwError(() => new Error('User not found'));
    }

    if (users instanceof Array) {
      const user = users.find((user) => user.email === userData.email);
      if (!user) {
        return throwError(() => new Error('User not found'));
      } else if (user.password !== userData.password) {
        return throwError(() => new Error('Password or email is incorrect'));
      } else if (user.email !== userData.email) {
        return throwError(() => new Error('Password or email is incorrect'));
      }

      this.localStorageService.setItem('currentUserId', user.id);
      this.currentUser.set(user);
      return of(user);
    }

    return throwError(() => new Error('An error occurred while logging in'));
  }

  logout(): void {
    this.localStorageService.removeItem('currentUserId');
    this.router.navigate([FeaturesE.auth, 'login']);
  }

  isAuthenticated(): boolean {
    return !!this.localStorageService.getItem('currentUserId');
  }
}
