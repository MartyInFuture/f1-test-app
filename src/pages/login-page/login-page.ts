import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCard, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatCardContent } from '@angular/material/card';
import { MatCardFooter } from '@angular/material/card';
import { RouterLink } from '@angular/router';

import { LoginForm } from '../../features/auth/components/login-form/login-form';
import { PageLayout } from '../../layouts/page-layout/page-layout';

@Component({
  selector: 'app-login-page',
  imports: [
    LoginForm,
    PageLayout,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatCardFooter,
    RouterLink,
  ],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {}
