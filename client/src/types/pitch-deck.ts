export interface Slide {
  id: number;
  name: string;
  title: string;
  description: string;
  icon: string;
  content: SlideContent;
}

export interface DeckTemplate {
  id: string;
  name: string;
  description: string;
  slideStructure: string[];
  icon: string;
  color: string;
}

export interface ContextTag {
  id: string;
  tag: string;
  source: string; // which slide/question generated this
  relevantSlides: number[];
  examples: string[];
}

export interface InvestorQuestion {
  id: string;
  question: string;
  slide: number;
  aiResponse: string;
  contextTags: string[];
  timestamp: Date;
}

export interface SlideContent {
  type: 'problem' | 'solution' | 'market' | 'business' | 'competition' | 'financials' | 'team' | 'investment';
  elements: ContentElement[];
}

export interface ContentElement {
  type: 'text' | 'statistic' | 'list' | 'chart' | 'image';
  content: any;
}

export interface ROICalculatorInputs {
  investmentAmount: number;
  successProbability: number;
  investmentDuration: number;
  marketScenario: 'conservative' | 'moderate' | 'aggressive';
}

export interface ROICalculatorResults {
  totalReturn: number;
  netProfit: number;
  roiMultiple: number;
  annualRoi: number;
  riskLevel: string;
}

export interface ChatMessage {
  id: string;
  message: string;
  response: string;
  timestamp: Date;
  isUser: boolean;
}

export interface AIResponse {
  response: string;
  confidence: number;
  suggestedFollowups: string[];
}
