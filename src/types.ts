export interface FAQ {
  q: string;
  a: string;
}

export interface QuickButton {
  label: string;
  prompt: string;
}

export interface SmartOptions {
  tone: string;
  platform: string;
  length: string;
  language: string;
  useEmojis: boolean;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: "Social Media" | "Writing" | "Video" | "Image";
  path: string;
  trending?: boolean;
  mostUsed?: boolean;
  promptTemplate: (input: string, options: SmartOptions) => string;
  seoTitle: string;
  seoDescription: string;
  content: string;
  faqs: FAQ[];
  quickButtons?: QuickButton[];
  suggestions?: string[];
}

export interface GenerationResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}
