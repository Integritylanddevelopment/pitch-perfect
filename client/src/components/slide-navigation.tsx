import { cn } from "@/lib/utils";
import { usePitchDeck } from "@/hooks/use-pitch-deck";

const slides = [
  { id: 1, name: "Problem Statement", description: "Market pain points", icon: "exclamation-triangle", color: "text-red-500" },
  { id: 2, name: "Solution Overview", description: "Our AI platform", icon: "lightbulb", color: "text-yellow-500" },
  { id: 3, name: "Market Opportunity", description: "$2.5B TAM", icon: "chart-line", color: "text-green-500" },
  { id: 4, name: "Business Model", description: "SaaS + Revenue share", icon: "cog", color: "text-blue-600" },
  { id: 5, name: "Competitive Analysis", description: "Market positioning", icon: "chess", color: "text-gray-600" },
  { id: 6, name: "Financial Projections", description: "5-year outlook", icon: "chart-bar", color: "text-green-500" },
  { id: 7, name: "Team & Advisors", description: "Leadership team", icon: "users", color: "text-blue-600" },
  { id: 8, name: "Investment Ask", description: "$2M Series A", icon: "handshake", color: "text-green-500" },
];

export function SlideNavigation() {
  const { currentSlide, navigateToSlide, toggleCalculator, session } = usePitchDeck();
  
  const progressPercentage = (currentSlide / slides.length) * 100;

  return (
    <div className="w-80 bg-white shadow-xl border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">TechVenture AI</h1>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Slide</span>
            <span className="text-sm font-semibold text-blue-600" data-testid="current-slide">{currentSlide}</span>
            <span className="text-sm text-gray-500">of</span>
            <span className="text-sm font-semibold text-gray-800" data-testid="total-slides">{slides.length}</span>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-600 to-green-500 h-2 rounded-full transition-all duration-500" 
            style={{ width: `${progressPercentage}%` }}
            data-testid="progress-bar"
          />
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {slides.map((slide) => (
          <div
            key={slide.id}
            className={cn(
              "rounded-lg p-4 cursor-pointer transition-all duration-200 border-l-4",
              currentSlide === slide.id
                ? "bg-blue-600 text-white border-green-500"
                : "bg-gray-100 text-gray-800 border-transparent hover:bg-gray-200"
            )}
            onClick={() => navigateToSlide(slide.id)}
            data-testid={`slide-nav-${slide.id}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">{slide.name}</h3>
                <p className={cn(
                  "text-xs mt-1",
                  currentSlide === slide.id ? "text-blue-100" : "text-gray-500"
                )}>
                  {slide.description}
                </p>
              </div>
              <i className={cn(
                `fas fa-${slide.icon}`,
                currentSlide === slide.id ? "text-green-400" : slide.color
              )} />
            </div>
          </div>
        ))}
      </div>

      {/* Presentation Controls */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center justify-between space-x-2">
          <button 
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
            data-testid="button-start-presentation"
          >
            <i className="fas fa-play mr-2"></i>Start
          </button>
          <button 
            className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200 text-sm font-medium"
            onClick={toggleCalculator}
            data-testid="button-toggle-calculator"
          >
            <i className="fas fa-download mr-2"></i>Export
          </button>
        </div>
      </div>
    </div>
  );
}
