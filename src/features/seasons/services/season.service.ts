import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';

import { SEASON_LIST_MOCK } from '../configs/season-list.mock';
import { SeasonDetailsI, SeasonI } from '../seasons.types';

@Injectable({
  providedIn: 'root',
})
export class SeasonService {
  private http = inject(HttpClient);
  getSeasons(): Observable<SeasonI[]> {
    return of(SEASON_LIST_MOCK).pipe(
      map((seasons) => {
        return seasons.map((season) => {
          return {
            season: season.season,
            wikiPostName: season.url.split('/').pop() ?? '',
          };
        });
      }),
    );
  }

  getSeasonDetails(wikiPostName: string): Observable<SeasonDetailsI | null> {
    if (!wikiPostName) return of(null);

    const url = 'https://en.wikipedia.org/w/api.php';
    const params = new HttpParams()
      .set('action', 'query')
      .set('prop', 'extracts|pageimages')
      .set('exintro', 'true')
      .set('explaintext', 'true')
      .set('pithumbsize', '1000')
      .set('format', 'json')
      .set('origin', '*')
      .set('titles', wikiPostName);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this.http.get<any>(url, { params }).pipe(
      map((res) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const page = Object.values(res.query.pages)[0] as any;
        return {
          title: page.title,
          description: page.extract,
          imageUrl: page.thumbnail?.source,
        };
      }),
    );
  }
}
