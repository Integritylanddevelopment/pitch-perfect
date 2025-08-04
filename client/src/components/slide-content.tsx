import { useState } from 'react';
import { usePitchDeck } from "@/hooks/use-pitch-deck";
import { SlideQASection } from "@/components/slide-qa-section";
import { TileDetailModal } from "@/components/tile-detail-modal";
import { getTemplateSlides } from "@/data/deck-templates";
import { getTileDetail } from "@/data/tile-details";

interface SlideContentType {
  title: string;
  subtitle: string;
  icon: string;
  iconColor: string;
  statistics: { value: string; label: string; color: string; }[];
  painPoints?: { title: string; description: string; }[];
  features?: { title: string; description: string; }[];
  marketSegments?: { segment: string; size: string; growth: string; }[];
  tiers?: { name: string; price: string; features: string; }[];
  projections?: { year: string; revenue: string; customers: string; arr: string; }[];
  competitors?: { name: string; weakness: string; }[];
  team?: { role: string; name: string; background: string; }[];
  useOfFunds?: { category: string; percentage: string; description: string; }[];
}

const slideContents: Record<number, SlideContentType> = {
  1: {
    title: "The Problem",
    subtitle: "Current AI development is fragmented, expensive, and inaccessible to 85% of businesses that need intelligent automation but lack technical expertise.",
    icon: "exclamation-triangle",
    iconColor: "from-red-500 to-orange-500",
    statistics: [
      { value: "$127B", label: "Lost annually due to inefficient processes", color: "text-red-500" },
      { value: "18 months", label: "Average AI implementation timeline", color: "text-yellow-500" },
      { value: "85%", label: "Of SMBs without AI adoption", color: "text-blue-600" },
    ],
    painPoints: [
      { title: "High Development Costs", description: "Custom AI solutions cost $500K-$2M+ per project" },
      { title: "Technical Complexity", description: "Requires specialized ML/AI engineering teams" },
      { title: "Long Implementation Times", description: "18+ months from concept to deployment" },
      { title: "Maintenance Burden", description: "Ongoing updates and model retraining required" },
    ]
  },
  2: {
    title: "The Solution",
    subtitle: "TechVenture AI democratizes artificial intelligence through a no-code platform that enables any business to build, deploy, and scale AI automation solutions in minutes, not months.",
    icon: "lightbulb",
    iconColor: "from-yellow-500 to-orange-500",
    statistics: [
      { value: "95%", label: "Faster deployment than custom solutions", color: "text-green-500" },
      { value: "80%", label: "Reduction in development costs", color: "text-blue-600" },
      { value: "No-Code", label: "Visual interface for AI creation", color: "text-purple-500" },
    ],
    features: [
      { title: "Drag & Drop AI Builder", description: "Visual interface for creating AI workflows" },
      { title: "Pre-trained Models", description: "Industry-specific AI models ready to deploy" },
      { title: "Real-time Integration", description: "Connect with existing business systems" },
      { title: "Automatic Scaling", description: "Cloud infrastructure that grows with your needs" },
    ]
  },
  3: {
    title: "Market Opportunity",
    subtitle: "The AI automation market represents a $2.5B opportunity growing at 34% CAGR, with SMBs representing the largest underserved segment.",
    icon: "chart-line",
    iconColor: "from-green-500 to-blue-500",
    statistics: [
      { value: "$2.5B", label: "Total Addressable Market (TAM)", color: "text-green-500" },
      { value: "34%", label: "Market CAGR through 2028", color: "text-blue-600" },
      { value: "$420M", label: "Serviceable Addressable Market", color: "text-purple-500" },
    ],
    marketSegments: [
      { segment: "Small Business (10-50 employees)", size: "$180M", growth: "42%" },
      { segment: "Mid-Market (50-500 employees)", size: "$240M", growth: "38%" },
      { segment: "Enterprise (500+ employees)", size: "$2.1B", growth: "29%" },
    ]
  },
  4: {
    title: "Business Model",
    subtitle: "Multi-tiered SaaS model with usage-based pricing and revenue sharing for enterprise implementations.",
    icon: "cog",
    iconColor: "from-blue-500 to-purple-500",
    statistics: [
      { value: "$49/mo", label: "Starter tier pricing", color: "text-blue-600" },
      { value: "85%", label: "Gross margin target", color: "text-green-500" },
      { value: "15%", label: "Revenue share on enterprise", color: "text-purple-500" },
    ],
    tiers: [
      { name: "Starter", price: "$49/mo", features: "Basic AI tools, 1K automation runs" },
      { name: "Professional", price: "$199/mo", features: "Advanced AI, 10K runs, integrations" },
      { name: "Enterprise", price: "Custom", features: "Unlimited runs, custom models, revenue share" },
    ]
  },
  5: {
    title: "Competitive Landscape",
    subtitle: "While traditional AI platforms focus on developers, TechVenture AI uniquely serves business users with no-code AI automation.",
    icon: "chess",
    iconColor: "from-gray-500 to-blue-500",
    statistics: [
      { value: "3.2x", label: "Faster time-to-value vs competitors", color: "text-green-500" },
      { value: "60%", label: "Lower total cost of ownership", color: "text-blue-600" },
      { value: "First", label: "No-code AI for SMBs", color: "text-purple-500" },
    ],
    competitors: [
      { name: "Traditional Platforms", weakness: "Developer-focused, complex setup" },
      { name: "Enterprise Solutions", weakness: "Too expensive for SMBs" },
      { name: "Low-code Platforms", weakness: "Limited AI capabilities" },
    ]
  },
  6: {
    title: "Financial Projections",
    subtitle: "Path to $50M ARR by Year 5 with strong unit economics and accelerating growth.",
    icon: "chart-bar",
    iconColor: "from-green-500 to-blue-500",
    statistics: [
      { value: "$50M", label: "Projected ARR by Year 5", color: "text-green-500" },
      { value: "120%", label: "Net Revenue Retention", color: "text-blue-600" },
      { value: "25%", label: "EBITDA margin at scale", color: "text-purple-500" },
    ],
    projections: [
      { year: "Year 1", revenue: "$1.2M", customers: "150", arr: "$1.2M" },
      { year: "Year 2", revenue: "$4.8M", customers: "600", arr: "$4.8M" },
      { year: "Year 3", revenue: "$12.5M", customers: "1,200", arr: "$12.5M" },
      { year: "Year 4", revenue: "$25M", customers: "2,100", arr: "$25M" },
      { year: "Year 5", revenue: "$50M", customers: "3,500", arr: "$50M" },
    ]
  },
  7: {
    title: "Team & Advisors",
    subtitle: "World-class team with deep expertise in AI, enterprise software, and scaling technology companies.",
    icon: "users",
    iconColor: "from-blue-500 to-purple-500",
    statistics: [
      { value: "75+ years", label: "Combined AI/ML experience", color: "text-blue-600" },
      { value: "3", label: "Previous unicorn exits", color: "text-green-500" },
      { value: "$2B+", label: "Prior companies' valuations", color: "text-purple-500" },
    ],
    team: [
      { role: "CEO", name: "Sarah Chen", background: "Former VP Engineering at DataRobot" },
      { role: "CTO", name: "Michael Rodriguez", background: "Ex-Google AI, Stanford PhD" },
      { role: "Head of Sales", name: "Jennifer Kim", background: "Former Salesforce Enterprise Sales" },
    ]
  },
  8: {
    title: "Investment Ask",
    subtitle: "Seeking $2M Series A to accelerate product development, expand our team, and capture market opportunity.",
    icon: "handshake",
    iconColor: "from-green-500 to-blue-500",
    statistics: [
      { value: "$2M", label: "Series A funding target", color: "text-green-500" },
      { value: "18 months", label: "Runway to profitability", color: "text-blue-600" },
      { value: "10x", label: "Expected investor return", color: "text-purple-500" },
    ],
    useOfFunds: [
      { category: "Product Development", percentage: "40%", description: "AI model training and platform features" },
      { category: "Sales & Marketing", percentage: "35%", description: "Customer acquisition and market expansion" },
      { category: "Team Expansion", percentage: "20%", description: "Key engineering and sales hires" },
      { category: "Operations", percentage: "5%", description: "Infrastructure and working capital" },
    ]
  }
};

export function SlideContent() {
  const { currentSlide, session } = usePitchDeck();
  const [selectedTile, setSelectedTile] = useState<string | null>(null);
  const content = slideContents[currentSlide as keyof typeof slideContents];
  
  // Get current slide title from template
  const deckTemplate = (session as any)?.deckTemplate || 'problem_solution';
  const templateSlides = getTemplateSlides(deckTemplate);
  const currentSlideTitle = templateSlides[currentSlide - 1] || content?.title || `Slide ${currentSlide}`;

  if (!content) {
    return (
      <div className="flex-1 bg-gradient-to-br from-gray-50 to-white p-8 overflow-y-auto">
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl text-gray-400 mb-4">📄</div>
            <h2 className="text-2xl font-bold text-gray-600 mb-2">Slide Not Found</h2>
            <p className="text-gray-500">The requested slide content is not available.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gradient-to-br from-gray-50 to-white p-8 overflow-y-auto">
      <div className="slide-content h-full flex flex-col justify-center animate-fade-in" data-testid={`slide-content-${currentSlide}`}>
        <div className="max-w-4xl mx-auto text-center">
          {/* Slide Icon */}
          <div className="mb-8">
            <div className={`inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r ${content.iconColor} rounded-full text-white text-4xl shadow-lg`}>
              <i className={`fas fa-${content.icon}`} data-testid={`icon-${content.icon}`} />
            </div>
          </div>

          {/* Slide Title */}
          <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight" data-testid="slide-title">
            {content.title}
          </h1>
          
          {/* Slide Subtitle */}
          <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto" data-testid="slide-subtitle">
            {content.subtitle}
          </p>

          {/* Key Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {content.statistics.map((stat, index) => {
              const tileId = currentSlide === 1 ? 'ai-adoption-stats' : 
                           currentSlide === 2 ? 'efficiency-gains' :
                           currentSlide === 3 ? 'market-opportunity' :
                           currentSlide === 6 ? 'revenue-projections' : null;
              
              return (
                <div 
                  key={index} 
                  className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  onClick={() => tileId && setSelectedTile(tileId)}
                  data-testid={`statistic-tile-${index}`}
                >
                  <div className={`text-3xl font-bold ${stat.color} mb-2 group-hover:scale-110 transition-transform duration-300`} data-testid={`statistic-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-gray-600 mb-2" data-testid={`statistic-label-${index}`}>
                    {stat.label}
                  </div>
                  {tileId && (
                    <div className="text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <i className="fas fa-click mr-1"></i>Click for details
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Content-specific sections */}
          {content.painPoints && (
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Pain Points</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                {content.painPoints.map((point, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-sm">
                      <i className="fas fa-times"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1" data-testid={`pain-point-title-${index}`}>
                        {point.title}
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid={`pain-point-description-${index}`}>
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {content.features && (
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                {content.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">
                      <i className="fas fa-check"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1" data-testid={`feature-title-${index}`}>
                        {feature.title}
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid={`feature-description-${index}`}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {content.marketSegments && (
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Market Segments</h3>
              <div className="space-y-4">
                {content.marketSegments.map((segment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="text-left">
                      <h4 className="font-semibold text-gray-800" data-testid={`segment-name-${index}`}>
                        {segment.segment}
                      </h4>
                    </div>
                    <div className="flex space-x-6">
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600" data-testid={`segment-size-${index}`}>
                          {segment.size}
                        </div>
                        <div className="text-xs text-gray-500">Market Size</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-500" data-testid={`segment-growth-${index}`}>
                          {segment.growth}
                        </div>
                        <div className="text-xs text-gray-500">CAGR</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {content.tiers && (
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Pricing Tiers</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {content.tiers.map((tier, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6 text-center">
                    <h4 className="text-xl font-bold text-gray-800 mb-2" data-testid={`tier-name-${index}`}>
                      {tier.name}
                    </h4>
                    <div className="text-2xl font-bold text-blue-600 mb-4" data-testid={`tier-price-${index}`}>
                      {tier.price}
                    </div>
                    <p className="text-gray-600 text-sm" data-testid={`tier-features-${index}`}>
                      {tier.features}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {content.projections && (
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Revenue Projections</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 text-gray-600">Year</th>
                      <th className="text-center py-2 text-gray-600">Revenue</th>
                      <th className="text-center py-2 text-gray-600">Customers</th>
                      <th className="text-center py-2 text-gray-600">ARR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {content.projections.map((projection, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-3 font-semibold text-gray-800" data-testid={`projection-year-${index}`}>
                          {projection.year}
                        </td>
                        <td className="py-3 text-center font-bold text-green-600" data-testid={`projection-revenue-${index}`}>
                          {projection.revenue}
                        </td>
                        <td className="py-3 text-center text-gray-600" data-testid={`projection-customers-${index}`}>
                          {projection.customers}
                        </td>
                        <td className="py-3 text-center font-semibold text-blue-600" data-testid={`projection-arr-${index}`}>
                          {projection.arr}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {content.useOfFunds && (
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Use of Funds</h3>
              <div className="space-y-4">
                {content.useOfFunds.map((fund, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800" data-testid={`fund-category-${index}`}>
                        {fund.category}
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid={`fund-description-${index}`}>
                        {fund.description}
                      </p>
                    </div>
                    <div className="text-2xl font-bold text-blue-600" data-testid={`fund-percentage-${index}`}>
                      {fund.percentage}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Q&A Section */}
          <SlideQASection 
            slideNumber={currentSlide}
            slideTitle={currentSlideTitle}
          />
        </div>
      </div>

      {/* Tile Detail Modal */}
      {selectedTile && (
        <TileDetailModal
          isOpen={!!selectedTile}
          onClose={() => setSelectedTile(null)}
          title={
            selectedTile === 'ai-adoption-stats' ? 'AI Adoption Gap Analysis' :
            selectedTile === 'efficiency-gains' ? 'Operational Efficiency Metrics' :
            selectedTile === 'market-opportunity' ? 'Market Opportunity Analysis' :
            selectedTile === 'revenue-projections' ? 'Financial Growth Projections' : ''
          }
          subtitle={
            selectedTile === 'ai-adoption-stats' ? '85% of SMBs Lack AI Implementation' :
            selectedTile === 'efficiency-gains' ? '40% Average Productivity Improvement' :
            selectedTile === 'market-opportunity' ? '$2.5B Total Addressable Market' :
            selectedTile === 'revenue-projections' ? '$50M ARR by Year 5 Target' : ''
          }
          content={getTileDetail(selectedTile) || { overview: '', keyPoints: [], details: [] }}
          color={
            selectedTile === 'ai-adoption-stats' ? 'from-red-500 to-orange-500' :
            selectedTile === 'efficiency-gains' ? 'from-yellow-500 to-orange-500' :
            selectedTile === 'market-opportunity' ? 'from-green-500 to-blue-500' :
            selectedTile === 'revenue-projections' ? 'from-green-500 to-blue-500' : 'from-blue-600 to-purple-600'
          }
          icon={
            selectedTile === 'ai-adoption-stats' ? 'exclamation-triangle' :
            selectedTile === 'efficiency-gains' ? 'lightbulb' :
            selectedTile === 'market-opportunity' ? 'chart-line' :
            selectedTile === 'revenue-projections' ? 'chart-bar' : 'info-circle'
          }
        />
      )}
    </div>
  );
}
