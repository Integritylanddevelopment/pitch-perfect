import { useState } from 'react';
import { cn } from "@/lib/utils";
import { usePitchDeck } from "@/hooks/use-pitch-deck";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

interface SlideQASectionProps {
  slideNumber: number;
  slideTitle: string;
}

const suggestedQuestionsBySlide: Record<number, string[]> = {
  1: [
    "Can you provide specific examples of this problem?",
    "How many businesses are affected by this issue?",
    "What's the cost of not solving this problem?",
    "How do companies currently handle this?"
  ],
  2: [
    "What makes your solution unique?",
    "How does this solve the core problem?",
    "What's your competitive advantage?",
    "Can you demonstrate the solution?"
  ],
  3: [
    "How did you calculate the market size?",
    "Who specifically is your target customer?",
    "What's your go-to-market strategy?",
    "How fast is this market growing?"
  ],
  4: [
    "What are your revenue streams?",
    "How do you price your product?",
    "What are your unit economics?",
    "When do you expect profitability?"
  ],
  5: [
    "Who are your main competitors?",
    "What's your defensible moat?",
    "How do you differentiate?",
    "What's your competitive strategy?"
  ],
  6: [
    "What are your key assumptions?",
    "How did you model your projections?",
    "What's your path to profitability?",
    "What are the key financial risks?"
  ],
  7: [
    "What's the team's relevant experience?",
    "Who are your key advisors?",
    "What expertise are you missing?",
    "How will you scale the team?"
  ],
  8: [
    "What will you use the funding for?",
    "What's your expected ROI timeline?",
    "What are the key milestones?",
    "What happens if you get less funding?"
  ]
};

export function SlideQASection({ slideNumber, slideTitle }: SlideQASectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [customQuestion, setCustomQuestion] = useState('');
  const { askAIQuestion, isAskingAI } = usePitchDeck();

  const suggestedQuestions = suggestedQuestionsBySlide[slideNumber] || [];

  const handleQuestionSubmit = (question: string) => {
    askAIQuestion(question);
    setCustomQuestion('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (customQuestion.trim()) {
        handleQuestionSubmit(customQuestion.trim());
      }
    }
  };

  return (
    <Card className="mt-8 border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-50 to-white">
      <div className="p-6">
        {/* Header */}
        <div 
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
          data-testid="qa-section-header"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
              <i className="fas fa-question-circle"></i>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">Ask Questions About: {slideTitle}</h3>
              <p className="text-sm text-gray-600">Get AI-powered insights and deeper explanations</p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-blue-600 transition-colors">
            <i className={cn(
              "fas transition-transform duration-200",
              isExpanded ? "fa-chevron-up" : "fa-chevron-down"
            )}></i>
          </button>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="mt-6 space-y-4" data-testid="qa-section-content">
            {/* Suggested Questions */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Suggested Questions:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors duration-200 text-sm"
                    onClick={() => handleQuestionSubmit(question)}
                    disabled={isAskingAI}
                    data-testid={`suggested-question-${slideNumber}-${index}`}
                  >
                    <i className="fas fa-comment-dots text-blue-500 mr-2"></i>
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Question Input */}
            <div className="border-t border-gray-200 pt-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Ask Your Own Question:</h4>
              <div className="flex space-x-3">
                <Input
                  placeholder={`Ask anything about ${slideTitle.toLowerCase()}...`}
                  value={customQuestion}
                  onChange={(e) => setCustomQuestion(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={isAskingAI}
                  className="flex-1"
                  data-testid="custom-question-input"
                />
                <Button
                  onClick={() => handleQuestionSubmit(customQuestion.trim())}
                  disabled={isAskingAI || !customQuestion.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                  data-testid="submit-custom-question"
                >
                  {isAskingAI ? (
                    <i className="fas fa-spinner fa-spin"></i>
                  ) : (
                    <i className="fas fa-paper-plane"></i>
                  )}
                </Button>
              </div>
            </div>

            {/* AI Thinking Indicator */}
            {isAskingAI && (
              <div className="bg-blue-100 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm">
                    <i className="fas fa-robot"></i>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <span className="text-blue-700 text-sm ml-2">AI is analyzing your question...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}