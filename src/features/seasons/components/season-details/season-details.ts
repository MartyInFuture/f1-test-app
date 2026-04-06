import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { CommentEntityType } from '../../../comments/comments.types';
import { CommentSection } from '../../../comments/components/comment-section/comment-section';
import { SeasonService } from '../../services/season.service';

@Component({
  selector: 'app-season-details',
  imports: [AsyncPipe, CommentSection],
  templateUrl: './season-details.html',
  styleUrl: './season-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeasonDetails {
  private route = inject(ActivatedRoute);
  private seasonService = inject(SeasonService);

  wikiPostName = this.route.snapshot.queryParamMap.get('wikiPostName');
  entityId = this.route.snapshot.paramMap.get('season') ?? '';
  entityType = CommentEntityType.season;

  seasonDetails$ = this.seasonService.getSeasonDetails(this.wikiPostName ?? '');
}
