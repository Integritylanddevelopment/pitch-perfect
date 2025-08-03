import { useState } from 'react';
import { cn } from "@/lib/utils";
import { usePitchDeck } from "@/hooks/use-pitch-deck";
import { DeckTemplateSelector } from "@/components/deck-template-selector";
import { ExportDeckModal } from "@/components/export-deck-modal";
import { DECK_TEMPLATES, getTemplateSlides } from "@/data/deck-templates";

const getSlideIcon = (slideName: string): string => {
  const iconMap: Record<string, string> = {
    'Problem Statement': 'exclamation-triangle',
    'Solution Overview': 'lightbulb', 
    'Market Opportunity': 'chart-line',
    'Business Model': 'cog',
    'Competitive Analysis': 'chess',
    'Financial Projections': 'chart-bar',
    'Team & Advisors': 'users',
    'Investment Ask': 'handshake',
    'Product Overview': 'desktop',
    'Key Features': 'star',
    'User Experience': 'user-check',
    'Market Validation': 'thumbs-up',
    'Growth Strategy': 'arrow-up',
    'Team & Vision': 'eye',
    'Funding Request': 'dollar-sign',
    'Market Overview': 'globe',
    'Market Size & Growth': 'chart-area',
    'Target Customer': 'crosshairs',
    'Our Solution': 'puzzle-piece',
    'Go-to-Market Strategy': 'rocket',
    'Revenue Model': 'credit-card',
    'Competitive Advantage': 'shield-alt',
    'Investment Opportunity': 'gem',
    'Company Overview': 'building',
    'Traction & Metrics': 'trending-up',
    'Product Innovation': 'flask',
    'Scaling Strategy': 'expand-arrows-alt',
    'Team Excellence': 'medal',
    'Investment Thesis': 'brain'
  };
  return iconMap[slideName] || 'circle';
};

export function SlideNavigation() {
  const { currentSlide, navigateToSlide, toggleCalculator, session } = usePitchDeck();
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  
  const deckTemplate = (session as any)?.deckTemplate || 'problem_solution';
  const templateData = DECK_TEMPLATES.find(t => t.id === deckTemplate) || DECK_TEMPLATES[0];
  const slides = getTemplateSlides(deckTemplate).map((name, index) => ({
    id: index + 1,
    name,
    description: `Slide ${index + 1}`,
    icon: getSlideIcon(name),
    color: "text-blue-600"
  }));
  
  const progressPercentage = (currentSlide / slides.length) * 100;

  const handleTemplateChange = (templateId: string) => {
    // In a real implementation, this would update the session
    console.log('Template changed to:', templateId);
  };

  return (
    <>
      <div className="w-80 bg-white shadow-xl border-r border-gray-200 flex flex-col">
        {/* Template Selector */}
        <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <button
            onClick={() => setShowTemplateSelector(true)}
            className="w-full p-4 bg-white border-2 border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 group shadow-sm hover:shadow-md transform hover:scale-[1.02]"
            data-testid="button-change-template"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={cn(
                  "w-8 h-8 rounded-lg bg-gradient-to-r flex items-center justify-center text-white text-sm",
                  templateData.color
                )}>
                  <i className={`fas fa-${templateData.icon}`}></i>
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-gray-800 group-hover:text-blue-600">
                    {templateData.name}
                  </div>
                  <div className="text-xs text-gray-500">Click to change style</div>
                </div>
              </div>
              <i className="fas fa-chevron-right text-gray-400 group-hover:text-blue-500"></i>
            </div>
          </button>
        </div>

        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-800">{(session as any)?.companyName || 'TechVenture AI'}</h1>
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
        <div className="p-4 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white">
          <div className="flex flex-col space-y-3">
            <button 
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 text-sm font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
              data-testid="button-start-presentation"
            >
              <i className="fas fa-play mr-3 text-lg"></i>
              Start Presentation Mode
            </button>
            <div className="flex space-x-2">
              <button 
                className="flex-1 bg-white border-2 border-green-300 text-green-700 py-2 px-3 rounded-lg hover:bg-green-50 hover:border-green-400 transition-all duration-200 text-xs font-medium shadow-sm hover:shadow-md transform hover:scale-105"
                onClick={toggleCalculator}
                data-testid="button-toggle-calculator"
              >
                <i className="fas fa-calculator mr-2"></i>ROI Tool
              </button>
              <button 
                className="flex-1 bg-white border-2 border-purple-300 text-purple-700 py-2 px-3 rounded-lg hover:bg-purple-50 hover:border-purple-400 transition-all duration-200 text-xs font-medium shadow-sm hover:shadow-md transform hover:scale-105"
                onClick={() => setShowExportModal(true)}
                data-testid="button-export-deck"
              >
                <i className="fas fa-download mr-2"></i>Export
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Template Selector Modal */}
      <DeckTemplateSelector
        selectedTemplate={deckTemplate}
        onTemplateSelect={handleTemplateChange}
        onClose={() => setShowTemplateSelector(false)}
        isOpen={showTemplateSelector}
      />

      {/* Export Deck Modal */}
      <ExportDeckModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
      />
    </>
  );
}