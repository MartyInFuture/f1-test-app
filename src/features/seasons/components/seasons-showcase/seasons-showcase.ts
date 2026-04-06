import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

import { SEASONS_SHOWCASE_LIST_MOCK } from '../../configs/seasons-showcase-list.mock';

@Component({
  selector: 'app-seasons-showcase',
  imports: [MatCardModule, RouterLink, MatButtonModule],
  templateUrl: './seasons-showcase.html',
  styleUrl: './seasons-showcase.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeasonsShowcase {
  iconicSeasons = signal(SEASONS_SHOWCASE_LIST_MOCK);
}
