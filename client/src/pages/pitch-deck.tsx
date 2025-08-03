import { useEffect } from 'react';
import { usePitchDeck } from '@/hooks/use-pitch-deck';
import { SlideNavigation } from '@/components/slide-navigation';
import { SlideContent } from '@/components/slide-content';
import { PresentationControls } from '@/components/presentation-controls';
import { ROICalculator } from '@/components/roi-calculator';
import { AIChatbot } from '@/components/ai-chatbot';

export default function PitchDeck() {
  const { 
    sessionId, 
    currentSlide, 
    nextSlide, 
    previousSlide, 
    createSession, 
    isCreatingSession 
  } = usePitchDeck();

  // Create session on mount if none exists
  useEffect(() => {
    if (!sessionId && !isCreatingSession) {
      createSession();
    }
  }, [sessionId, isCreatingSession, createSession]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        previousSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'Escape') {
        // Close overlays handled by individual components
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, previousSlide]);

  if (isCreatingSession) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-lg font-medium text-gray-800">Loading presentation...</p>
          <p className="text-sm text-gray-500">Preparing AI-powered features</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 font-sans overflow-hidden" data-testid="pitch-deck-container">
      {/* Main Layout */}
      <div className="flex h-screen">
        {/* Sidebar Navigation */}
        <SlideNavigation />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Top Navigation Bar */}
          <PresentationControls />

          {/* Slide Content */}
          <SlideContent />
        </div>

        {/* ROI Calculator Sidebar */}
        <ROICalculator />
      </div>

      {/* AI Chat Overlay */}
      <AIChatbot />
    </div>
  );
}
