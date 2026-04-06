export interface ResponseSeasonI {
  season: string;
  url: string;
}

export interface SeasonI {
  season: string | number;
  wikiPostName: string;
}

export interface IconicSeasonI extends SeasonI {
  imageUrl: string;
  subtitle: string;
}

export interface SeasonDetailsI {
  description: string;
  imageUrl?: string;
  title: string;
}
