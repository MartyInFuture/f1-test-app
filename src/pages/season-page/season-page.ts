import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SeasonDetails } from '../../features/seasons/components/season-details/season-details';
import { PageLayout } from '../../layouts/page-layout/page-layout';

@Component({
  selector: 'app-season-page',
  imports: [SeasonDetails, PageLayout],
  templateUrl: './season-page.html',
  styleUrl: './season-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeasonPage {}
