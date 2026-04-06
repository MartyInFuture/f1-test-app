import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCard, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatCardContent } from '@angular/material/card';
import { MatCardFooter } from '@angular/material/card';
import { RouterLink } from '@angular/router';

import { RegisterForm } from '../../features/auth/components/register-form/register-form';
import { PageLayout } from '../../layouts/page-layout/page-layout';

@Component({
  selector: 'app-register-page',
  imports: [
    RegisterForm,
    PageLayout,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatCardFooter,
    RouterLink,
  ],
  templateUrl: './register-page.html',
  styleUrl: './register-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterPage {}
