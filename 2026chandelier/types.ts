export interface ComparisonItem {
  attribute: string;
  past: string;
  future: string;
  reason: string;
}

export interface MaterialTrend {
  name: string;
  description: string;
  icon: string;
}

export interface ColorPalette {
  name: string;
  hex: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
