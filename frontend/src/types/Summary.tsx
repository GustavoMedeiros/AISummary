export interface Summary {
  id: number;
  articleUrl?: string | null;
  originalText?: string;
  summarizedText: string;
}