import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';

import { AuthService } from '../../features/auth/services/auth.service';

export const publicGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  if (authService.isAuthenticated()) {
    return false;
  }
  return true;
};
