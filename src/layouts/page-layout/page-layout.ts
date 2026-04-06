import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Header } from '../header/header';

@Component({
  selector: 'app-page-layout',
  imports: [Header],
  templateUrl: './page-layout.html',
  styleUrl: './page-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageLayout {
  isHeaderVisible = input<boolean>(true);
}
