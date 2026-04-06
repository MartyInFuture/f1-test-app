import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  subKey = 'f1';

  setItem(key: string, value: unknown): void {
    const stringifiedValue = JSON.stringify(value);
    localStorage.setItem(this.getKey(key), stringifiedValue);
  }

  getItem(key: string): unknown | null {
    const value = localStorage.getItem(this.getKey(key));
    return value ? JSON.parse(value) : null;
  }

  removeItem(key: string): void {
    localStorage.removeItem(this.getKey(key) ?? '');
  }

  clear(): void {
    const prefix = `${this.subKey}:`;

    Object.keys(localStorage)
      .filter((key) => key.startsWith(prefix))
      .forEach((key) => localStorage.removeItem(key));
  }

  getKey(key: string): string {
    return `${this.subKey}:${key}`;
  }
}
