import type { DeckTemplate } from '@/types/pitch-deck';

export const DECK_TEMPLATES: DeckTemplate[] = [
  {
    id: 'problem_solution',
    name: 'Problem-Solution',
    description: 'Classic startup pitch focusing on problem identification and solution validation',
    slideStructure: ['Problem Statement', 'Solution Overview', 'Market Opportunity', 'Business Model', 'Competitive Analysis', 'Financial Projections', 'Team & Advisors', 'Investment Ask'],
    icon: 'lightbulb',
    color: 'from-blue-500 to-green-500'
  },
  {
    id: 'product_demo',
    name: 'Product Demo',
    description: 'Product-first approach showcasing features, benefits, and user validation',
    slideStructure: ['Product Overview', 'Key Features', 'User Experience', 'Market Validation', 'Business Model', 'Growth Strategy', 'Team & Vision', 'Funding Request'],
    icon: 'desktop',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'market_opportunity',
    name: 'Market-First',
    description: 'Market-driven pitch emphasizing opportunity size and strategic positioning',
    slideStructure: ['Market Overview', 'Market Size & Growth', 'Target Customer', 'Our Solution', 'Go-to-Market Strategy', 'Revenue Model', 'Competitive Advantage', 'Investment Opportunity'],
    icon: 'chart-line',
    color: 'from-green-500 to-blue-500'
  },
  {
    id: 'traction_focused',
    name: 'Traction-Driven',
    description: 'Results-oriented pitch highlighting growth metrics and proven success',
    slideStructure: ['Company Overview', 'Traction & Metrics', 'Market Opportunity', 'Product Innovation', 'Business Model', 'Scaling Strategy', 'Team Excellence', 'Investment Thesis'],
    icon: 'trending-up',
    color: 'from-orange-500 to-red-500'
  }
];

export const getTemplateSlides = (templateId: string) => {
  const template = DECK_TEMPLATES.find(t => t.id === templateId);
  return template?.slideStructure || DECK_TEMPLATES[0].slideStructure;
};