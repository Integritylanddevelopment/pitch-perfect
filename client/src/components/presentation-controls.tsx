import { usePitchDeck } from "@/hooks/use-pitch-deck";

export function PresentationControls() {
  const { currentSlide, nextSlide, previousSlide, toggleCalculator, toggleAIChat } = usePitchDeck();

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between relative z-40 shadow-sm">
      <div className="flex items-center space-x-6">
        <h1 className="text-xl font-bold text-gray-800">TechVenture AI Investment Presentation</h1>
        <div className="flex items-center space-x-2">
          <button 
            className="p-2 bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={previousSlide}
            disabled={currentSlide <= 1}
            data-testid="button-previous-slide"
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
            Slide {currentSlide} of 8
          </span>
          <button 
            className="p-2 bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={nextSlide}
            disabled={currentSlide >= 8}
            data-testid="button-next-slide"
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
        <div className="text-xs text-gray-500">Use arrow keys to navigate</div>
      </div>
      <div className="flex items-center space-x-3">
        <button 
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg transform hover:scale-105"
          onClick={toggleCalculator}
          data-testid="button-toggle-calculator"
        >
          <i className="fas fa-calculator mr-2"></i>ROI Calculator
        </button>
        <button 
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg transform hover:scale-105"
          onClick={toggleAIChat}
          data-testid="button-toggle-ai-chat"
        >
          <i className="fas fa-robot mr-2"></i>Ask AI
        </button>
      </div>
    </div>
  );
}
