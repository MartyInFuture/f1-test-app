import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SeasonPicker } from '../../features/seasons/components/season-picker/season-picker';
import { PageLayout } from '../../layouts/page-layout/page-layout';

@Component({
  selector: 'app-season-list-page',
  imports: [SeasonPicker, PageLayout],
  templateUrl: './season-list-page.html',
  styleUrl: './season-list-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeasonListPage {}
