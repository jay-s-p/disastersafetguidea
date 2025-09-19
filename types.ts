export interface TranslatedContent {
  name: string;
  dos: string[];
  donts: string[];
  duringTitle: string;
  indoorTips: string[];
  outdoorTips: string[];
}

export interface Disaster {
  id: string;
  translations: {
    [key: string]: TranslatedContent;
  };
}