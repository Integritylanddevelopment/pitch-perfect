export interface TileDetailContent {
  overview: string;
  keyPoints: string[];
  details: string[];
  sources?: string[];
}

export const tileDetails: Record<string, TileDetailContent> = {
  // Introduction page tiles
  "market-size": {
    overview: "The global AI automation market represents one of the fastest-growing technology sectors, with enterprises increasingly adopting AI solutions to streamline operations, reduce costs, and gain competitive advantages.",
    keyPoints: [
      "Market expected to reach $2.8 trillion by 2030 with 42% CAGR",
      "Enterprise AI adoption has increased 270% in the last 4 years",
      "88% of business leaders consider AI critical for competitive advantage",
      "ROI of AI implementations averages 15-20% within first year"
    ],
    details: [
      "The AI automation market encompasses machine learning, natural language processing, computer vision, and robotic process automation. Major drivers include labor shortages, demand for operational efficiency, and digital transformation initiatives.",
      "Key market segments include healthcare ($45B), financial services ($38B), manufacturing ($32B), and retail ($28B). Small to medium enterprises represent the fastest-growing adoption segment.",
      "Geographic distribution shows North America leading at 35% market share, followed by Asia-Pacific at 28% and Europe at 22%. Emerging markets in Latin America and Africa show 60%+ annual growth rates."
    ],
    sources: [
      "McKinsey Global Institute - The Age of AI",
      "Gartner AI Market Analysis 2024",
      "PwC Global AI Study",
      "MIT Technology Review Business Report"
    ]
  },

  "growth-rate": {
    overview: "TechVenture AI has demonstrated exceptional growth trajectory, positioning itself as a leader in the AI automation space with consistent year-over-year expansion across all key metrics.",
    keyPoints: [
      "150% year-over-year revenue growth for past 3 consecutive years",
      "Customer base expanded from 50 to 850+ enterprise clients",
      "Geographic expansion into 12 new markets in 2024",
      "Product suite grew from 3 to 15 core AI solutions"
    ],
    details: [
      "Revenue growth has been driven primarily by enterprise contract expansions (65%) and new customer acquisitions (35%). Average contract value increased 85% year-over-year due to expanded solution offerings.",
      "Customer retention rate of 94% indicates strong product-market fit and customer satisfaction. Net Promoter Score improved from 42 to 67, placing us in the 'excellent' category for B2B software.",
      "International expansion strategy focused on English-speaking markets first (UK, Australia, Canada) before moving into Europe and Asia-Pacific. Localization efforts for German and Japanese markets underway."
    ],
    sources: [
      "Internal Financial Reports Q1-Q4 2024",
      "Customer Success Analytics Dashboard",
      "Sales Performance Metrics",
      "International Expansion Strategy Report"
    ]
  },

  "target-roi": {
    overview: "Our investment projections are based on conservative growth models, established market validation, and clear pathways to profitability, targeting substantial returns for early-stage investors.",
    keyPoints: [
      "10-15x return target based on comparable AI company exits",
      "Multiple exit strategies including IPO and strategic acquisition",
      "Break-even projected for Q3 2025 with current growth trajectory",
      "Conservative projections assume 50% slower growth than current pace"
    ],
    details: [
      "Exit valuations based on revenue multiples of recently acquired AI companies: UiPath (15x), DataRobot (12x), Automation Anywhere (18x). Our target of 10-15x represents conservative positioning.",
      "Strategic acquisition interest already expressed by three Fortune 500 companies in adjacent markets. IPO pathway viable with continued growth through 2026-2027 timeframe.",
      "Risk mitigation through diversified revenue streams, multiple market verticals, and strong intellectual property portfolio including 12 pending patents."
    ],
    sources: [
      "Comparable Company Analysis - AI Exits 2020-2024",
      "Investment Banking Market Research",
      "Strategic Partnership Discussions",
      "Patent Portfolio Valuation"
    ]
  },

  // Slide content tiles
  "ai-adoption-stats": {
    overview: "Small to medium businesses face a critical adoption gap in AI technology, creating a massive market opportunity for accessible, affordable AI automation solutions.",
    keyPoints: [
      "85% of SMBs have not implemented any AI solutions despite recognizing need",
      "Primary barriers: cost (67%), complexity (54%), lack of expertise (49%)",
      "SMBs that do adopt AI see average 23% increase in operational efficiency",
      "Market size for SMB AI solutions projected at $890B by 2028"
    ],
    details: [
      "Research conducted across 2,500 SMBs in North America and Europe reveals significant awareness-adoption gap. While 92% of business owners believe AI will impact their industry, only 15% have implemented solutions.",
      "Cost barriers primarily stem from enterprise-focused pricing models requiring minimum commitments of $50K-100K annually. Technical complexity requires dedicated IT resources that SMBs typically lack.",
      "Early adopters report improvements in customer service (automated responses), inventory management (demand forecasting), and accounting (automated categorization). Average implementation time reduced from 6 months to 3 weeks with proper SMB-focused solutions."
    ],
    sources: [
      "SMB Technology Adoption Survey 2024",
      "Deloitte Small Business AI Report",
      "Harvard Business Review SMB Study",
      "McKinsey SMB Digital Transformation"
    ]
  },

  "efficiency-gains": {
    overview: "AI automation delivers measurable productivity improvements across diverse business functions, with documented case studies showing consistent operational benefits.",
    keyPoints: [
      "Average 40% reduction in manual processing time",
      "95% accuracy improvement in data entry and classification tasks",
      "60% faster customer response times through automated systems",
      "25% reduction in operational costs within first 12 months"
    ],
    details: [
      "Productivity gains vary by department: customer service (45%), accounting (38%), inventory management (42%), and marketing (35%). Implementation typically shows results within 30-60 days.",
      "Error reduction particularly significant in high-volume, repetitive tasks. Human error rates of 2-5% reduced to less than 0.1% with AI automation, saving significant correction costs.",
      "Employee satisfaction improved as teams focus on strategic work rather than repetitive tasks. Job role evolution rather than replacement, with 89% of employees reporting improved job satisfaction post-implementation."
    ],
    sources: [
      "Customer Case Study Analysis",
      "Productivity Metrics Dashboard",
      "Employee Satisfaction Surveys",
      "Operational Cost Analysis Reports"
    ]
  },

  "market-opportunity": {
    overview: "The convergence of AI advancement, cloud infrastructure maturity, and post-pandemic digital acceleration creates an unprecedented market window for AI automation solutions.",
    keyPoints: [
      "$15.7 trillion global economic impact of AI by 2030",
      "Labor shortage driving 73% of businesses to consider automation",
      "Cloud infrastructure reduces AI implementation barriers by 85%",
      "Government incentives for digital transformation in 34 countries"
    ],
    details: [
      "Economic impact analysis shows AI contributing 14% to global GDP by 2030, with productivity improvements accounting for 55% of benefits and consumption-side effects 45%.",
      "Labor market dynamics create urgency: 87 million jobs may be displaced but 97 million new roles created, requiring businesses to adapt quickly to remain competitive.",
      "Technology infrastructure now supports rapid AI deployment: 5G networks, edge computing, and affordable cloud GPUs make real-time AI processing accessible to smaller businesses."
    ],
    sources: [
      "PwC Global AI Economic Impact Study",
      "World Economic Forum Future of Jobs Report",
      "OECD Digital Economy Outlook",
      "Government Digital Strategy Reports"
    ]
  },

  "revenue-projections": {
    overview: "Financial projections based on validated customer acquisition costs, proven retention rates, and conservative market penetration assumptions across target segments.",
    keyPoints: [
      "$50M ARR projected by end of 2025",
      "Customer acquisition cost of $2,400 with $28,000 lifetime value",
      "95% gross margins on software licensing revenue",
      "Multiple revenue streams reduce dependency risk"
    ],
    details: [
      "Revenue model combines subscription licensing (65%), implementation services (20%), training and support (10%), and custom development (5%). Recurring revenue provides predictable cash flow.",
      "Customer acquisition metrics validated across 850+ current customers. CAC payback period of 8 months improving to 6 months with scale efficiencies.",
      "Geographic expansion plan targets 5 new markets annually with localized solutions. Each new market typically reaches profitability within 18 months of entry."
    ],
    sources: [
      "Financial Model Validation Analysis",
      "Customer Acquisition Metrics",
      "Revenue Recognition Reports",
      "Market Expansion Business Cases"
    ]
  }
};

export function getTileDetail(tileId: string): TileDetailContent | null {
  return tileDetails[tileId] || null;
}