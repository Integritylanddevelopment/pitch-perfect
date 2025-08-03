import { useState, useEffect, useRef } from 'react';
import { cn } from "@/lib/utils";
import { usePitchDeck } from "@/hooks/use-pitch-deck";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

const suggestedQuestions = [
  { 
    id: 'market-size',
    question: "What's the total addressable market size?",
    icon: "chart-line",
    color: "text-green-500"
  },
  { 
    id: 'competition',
    question: "Who are your main competitors?",
    icon: "users",
    color: "text-blue-600"
  },
  { 
    id: 'revenue-model',
    question: "How does the revenue model work?",
    icon: "dollar-sign",
    color: "text-green-500"
  },
  { 
    id: 'team-experience',
    question: "What's the team's experience?",
    icon: "user-tie",
    color: "text-gray-600"
  },
];

export function AIChatbot() {
  const { showAIChat, toggleAIChat, askAIQuestion, isAskingAI, aiSuggestions } = usePitchDeck();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (showAIChat && messages.length === 0) {
      // Add welcome message when chat opens
      setMessages([{
        id: 'welcome',
        content: "Hello! I'm your AI investment advisor. I can answer questions about TechVenture AI's business model, market opportunity, financials, and more. What would you like to know?",
        isUser: false,
        timestamp: new Date(),
      }]);
    }
  }, [showAIChat, messages.length]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isAskingAI) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      content: inputValue.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    try {
      const response = await new Promise<any>((resolve, reject) => {
        askAIQuestion(inputValue.trim());
        // Note: The actual response handling should be done through the query cache
        // For now, we'll simulate a response
        setTimeout(() => {
          resolve({ response: "AI response will be handled through the query system" });
        }, 1000);
      });
      
      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        content: response.response,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        content: "I'm sorry, I encountered an error processing your question. Please try again.",
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question);
    handleSendMessage();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!showAIChat) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center opacity-100 transition-opacity duration-300" data-testid="ai-chat-overlay">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[80vh] flex flex-col">
        {/* Chat Header */}
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-600 text-white rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <i className="fas fa-robot text-lg"></i>
              </div>
              <div>
                <h3 className="text-lg font-bold">AI Investment Advisor</h3>
                <p className="text-sm text-blue-100">Ask questions about this pitch deck</p>
              </div>
            </div>
            <button 
              className="text-white hover:text-blue-200 transition-colors duration-200"
              onClick={toggleAIChat}
              data-testid="button-close-ai-chat"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <ScrollArea className="flex-1 p-6 min-h-96 max-h-96">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={cn(
                "flex items-start space-x-3",
                message.isUser && "justify-end"
              )}>
                {!message.isUser && (
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm">
                    <i className="fas fa-robot"></i>
                  </div>
                )}
                <div className={cn(
                  "flex-1 max-w-xs",
                  message.isUser && "order-first"
                )}>
                  <div className={cn(
                    "rounded-lg p-4",
                    message.isUser 
                      ? "bg-blue-600 text-white ml-auto" 
                      : "bg-gray-100 text-gray-800"
                  )} data-testid={`chat-message-${message.id}`}>
                    <p>{message.content}</p>
                  </div>
                  <p className={cn(
                    "text-xs text-gray-500 mt-1",
                    message.isUser && "text-right"
                  )}>
                    {message.isUser ? 'You' : 'AI Assistant'} • {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                {message.isUser && (
                  <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white text-sm">
                    <i className="fas fa-user"></i>
                  </div>
                )}
              </div>
            ))}

            {/* Suggested Questions (only show if no user messages yet) */}
            {messages.length <= 1 && (
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3">Suggested Questions:</h4>
                <div className="space-y-2">
                  {suggestedQuestions.map((suggestion) => (
                    <button
                      key={suggestion.id}
                      className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200 text-sm"
                      onClick={() => handleSuggestedQuestion(suggestion.question)}
                      data-testid={`button-suggested-question-${suggestion.id}`}
                    >
                      <i className={`fas fa-${suggestion.icon} ${suggestion.color} mr-2`}></i>
                      {suggestion.question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isAskingAI && (
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm">
                  <i className="fas fa-robot"></i>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-lg p-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <span className="text-gray-500 text-sm ml-2">AI is thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Chat Input */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex space-x-3">
            <Input
              placeholder="Ask me anything about this investment opportunity..."
              className="flex-1"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isAskingAI}
              data-testid="input-ai-chat-message"
            />
            <Button 
              onClick={handleSendMessage}
              disabled={isAskingAI || !inputValue.trim()}
              className="bg-blue-600 hover:bg-blue-700"
              data-testid="button-send-message"
            >
              <i className="fas fa-paper-plane"></i>
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            <i className="fas fa-shield-alt mr-1"></i>
            All conversations are confidential and secured
          </p>
        </div>
      </div>
    </div>
  );
}
