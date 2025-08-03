import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import type { PitchDeckSession, RoiCalculation } from '@shared/schema';
import type { ROICalculatorInputs, AIResponse } from '@/types/pitch-deck';

export function usePitchDeck() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [showCalculator, setShowCalculator] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);
  const queryClient = useQueryClient();

  // Create session
  const createSessionMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/sessions', {
        currentSlide: 1,
        calculatorData: null,
        chatHistory: [],
      });
      return response.json() as Promise<PitchDeckSession>;
    },
    onSuccess: (session) => {
      setSessionId(session.id);
      queryClient.setQueryData(['sessions', session.id], session);
    },
  });

  // Get session
  const { data: session } = useQuery({
    queryKey: ['sessions', sessionId],
    enabled: !!sessionId,
  });

  // Update session
  const updateSessionMutation = useMutation({
    mutationFn: async (updates: { currentSlide?: number; calculatorData?: any }) => {
      if (!sessionId) throw new Error('No session ID');
      const response = await apiRequest('PATCH', `/api/sessions/${sessionId}`, updates);
      return response.json() as Promise<PitchDeckSession>;
    },
    onSuccess: (session) => {
      queryClient.setQueryData(['sessions', sessionId], session);
    },
  });

  // Calculate ROI
  const calculateROIMutation = useMutation({
    mutationFn: async (inputs: ROICalculatorInputs) => {
      if (!sessionId) throw new Error('No session ID');
      const response = await apiRequest('POST', '/api/roi/calculate', {
        sessionId,
        ...inputs,
      });
      return response.json() as Promise<RoiCalculation>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calculations', sessionId] });
    },
  });

  // Get calculations
  const { data: calculations = [] } = useQuery({
    queryKey: ['calculations', sessionId],
    enabled: !!sessionId,
  });

  // Ask AI question
  const askAIQuestionMutation = useMutation({
    mutationFn: async (question: string) => {
      if (!sessionId) throw new Error('No session ID');
      const response = await apiRequest('POST', '/api/ai/ask', {
        question,
        sessionId,
        currentSlide,
      });
      return response.json() as Promise<AIResponse>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat', sessionId] });
    },
  });

  // Get chat history
  const { data: chatHistory = [] } = useQuery({
    queryKey: ['chat', sessionId],
    enabled: !!sessionId,
  });

  // Get AI suggestions
  const { data: aiSuggestions = [] } = useQuery({
    queryKey: ['suggestions', currentSlide],
    select: (data: any) => data.suggestions || [],
  });

  // Navigation functions
  const navigateToSlide = useCallback((slideNumber: number) => {
    if (slideNumber >= 1 && slideNumber <= 8) {
      setCurrentSlide(slideNumber);
      updateSessionMutation.mutate({ currentSlide: slideNumber });
    }
  }, [updateSessionMutation]);

  const nextSlide = useCallback(() => {
    if (currentSlide < 8) {
      navigateToSlide(currentSlide + 1);
    }
  }, [currentSlide, navigateToSlide]);

  const previousSlide = useCallback(() => {
    if (currentSlide > 1) {
      navigateToSlide(currentSlide - 1);
    }
  }, [currentSlide, navigateToSlide]);

  // Toggle functions
  const toggleCalculator = useCallback(() => {
    setShowCalculator(prev => !prev);
  }, []);

  const toggleAIChat = useCallback(() => {
    setShowAIChat(prev => !prev);
  }, []);

  return {
    // State
    sessionId,
    currentSlide,
    showCalculator,
    showAIChat,
    session,
    calculations,
    chatHistory,
    aiSuggestions,
    
    // Actions
    createSession: createSessionMutation.mutate,
    navigateToSlide,
    nextSlide,
    previousSlide,
    toggleCalculator,
    toggleAIChat,
    calculateROI: calculateROIMutation.mutate,
    askAIQuestion: askAIQuestionMutation.mutate,
    
    // Loading states
    isCreatingSession: createSessionMutation.isPending,
    isUpdatingSession: updateSessionMutation.isPending,
    isCalculatingROI: calculateROIMutation.isPending,
    isAskingAI: askAIQuestionMutation.isPending,
  };
}
