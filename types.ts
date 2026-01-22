
export interface InfographicData {
  topic: string;
  grade: string;
  author: string;
}

export interface InfographicContent {
  title: string;
  subtitle: string;
  points: {
    label: string;
    description: string;
  }[];
  summary: string;
}

export interface GenerationResult {
  content: InfographicContent;
  imageUrl: string;
}
