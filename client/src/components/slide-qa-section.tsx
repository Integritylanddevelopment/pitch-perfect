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
  const [lastAIResponse, setLastAIResponse] = useState<string | null>(null);

  const suggestedQuestions = suggestedQuestionsBySlide[slideNumber] || [];

  const handleQuestionSubmit = (question: string) => {
    askAIQuestion(question);
    setCustomQuestion('');
    // Simulate AI response for demo (in real app, this would come from the mutation)
    setTimeout(() => {
      setLastAIResponse(`AI Response: Based on our analysis of ${slideTitle.toLowerCase()}, here are specific examples and insights that will carry through your presentation...`);
    }, 2000);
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
    <Card className="mt-8 border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-50 to-white shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="p-6">
        {/* Header */}
        <div 
          className="flex items-center justify-between cursor-pointer group"
          onClick={() => setIsExpanded(!isExpanded)}
          data-testid="qa-section-header"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-200">
              <i className="fas fa-question-circle text-lg"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors">
                Ask Questions About: {slideTitle}
              </h3>
              <p className="text-sm text-gray-600">Get AI-powered insights that influence your entire presentation</p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-blue-600 transition-all duration-200 p-2 rounded-full hover:bg-blue-100">
            <i className={cn(
              "fas transition-transform duration-300 text-lg",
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
                    className="text-left p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 text-sm shadow-sm hover:shadow-md transform hover:scale-[1.02] group"
                    onClick={() => handleQuestionSubmit(question)}
                    disabled={isAskingAI}
                    data-testid={`suggested-question-${slideNumber}-${index}`}
                  >
                    <i className="fas fa-comment-dots text-blue-500 mr-3 group-hover:text-blue-600"></i>
                    <span className="font-medium">{question}</span>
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
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 px-6"
                  data-testid="submit-custom-question"
                >
                  {isAskingAI ? (
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                  ) : (
                    <i className="fas fa-paper-plane mr-2"></i>
                  )}
                  {isAskingAI ? 'Analyzing...' : 'Ask AI'}
                </Button>
              </div>
            </div>

            {/* AI Thinking Indicator */}
            {isAskingAI && (
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-blue-200 rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white">
                    <i className="fas fa-robot"></i>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <span className="text-blue-700 font-medium ml-3">AI is creating contextual insights that will enhance your entire presentation...</span>
                  </div>
                </div>
              </div>
            )}

            {/* AI Response Display */}
            {lastAIResponse && !isAskingAI && (
              <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-4 shadow-lg">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      <i className="fas fa-tags mr-2 text-blue-500"></i>
                      Context Tags Created - Will Influence Future Slides
                    </h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{lastAIResponse}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Market Validation</span>
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Investor Interest</span>
                      <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">Growth Potential</span>
                    </div>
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