import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatToolbar } from '@angular/material/toolbar';
import { Router, RouterLink } from '@angular/router';

import { LocalStorageService } from '../../core/services/local-storage.service';
import { AuthService } from '../../features/auth/services/auth.service';
import { FeaturesE } from '../../features/features.types';

@Component({
  selector: 'app-header',
  imports: [MatButton, MatDivider, MatMenu, MatMenuTrigger, MatToolbar, RouterLink, MatIcon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  authService = inject(AuthService);
  localStorageService = inject(LocalStorageService);
  router = inject(Router);

  onReset(): void {
    this.localStorageService.clear();
    this.router.navigate([FeaturesE.auth, 'register']);
  }
}
