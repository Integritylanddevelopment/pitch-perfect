import { usePitchDeck } from "@/hooks/use-pitch-deck";

export function PresentationControls() {
  const { currentSlide, nextSlide, previousSlide, toggleCalculator, toggleAIChat } = usePitchDeck();

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <button 
          className="p-2 text-gray-500 hover:text-blue-600 transition-colors duration-200 disabled:opacity-50"
          onClick={previousSlide}
          disabled={currentSlide <= 1}
          data-testid="button-previous-slide"
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        <button 
          className="p-2 text-gray-500 hover:text-blue-600 transition-colors duration-200 disabled:opacity-50"
          onClick={nextSlide}
          disabled={currentSlide >= 8}
          data-testid="button-next-slide"
        >
          <i className="fas fa-chevron-right"></i>
        </button>
        <div className="text-sm text-gray-500">Use arrow keys to navigate</div>
      </div>
      <div className="flex items-center space-x-4">
        <button 
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 text-sm font-medium"
          onClick={toggleCalculator}
          data-testid="button-toggle-calculator"
        >
          <i className="fas fa-calculator mr-2"></i>ROI Calculator
        </button>
        <button 
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
          onClick={toggleAIChat}
          data-testid="button-toggle-ai-chat"
        >
          <i className="fas fa-robot mr-2"></i>Ask AI
        </button>
      </div>
    </div>
  );
}
