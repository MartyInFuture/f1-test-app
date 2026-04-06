import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { SeasonI } from '../../seasons.types';
import { SeasonService } from '../../services/season.service';

@Component({
  selector: 'app-season-picker',
  imports: [AsyncPipe, RouterLink, MatButtonModule],
  templateUrl: './season-picker.html',
  styleUrl: './season-picker.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeasonPicker {
  seasonService = inject(SeasonService);

  groupedSeasons$ = this.seasonService.getSeasons().pipe(
    map((seasons) => {
      const sorted = [...seasons].sort((a, b) => Number(b.season) - Number(a.season));

      const groups = new Map<number, SeasonI[]>();

      sorted.forEach((season) => {
        const decade = Math.floor(Number(season.season) / 10) * 10;

        if (!groups.has(decade)) {
          groups.set(decade, []);
        }
        groups.get(decade)!.push(season);
      });

      return Array.from(groups.entries()).map(([decade, seasons]) => ({
        decade,
        seasons,
      }));
    }),
  );
}
