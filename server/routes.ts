import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateAIResponse, generateContextualSuggestions, type PitchDeckContext } from "./services/openai";
import { insertPitchDeckSessionSchema, insertRoiCalculationSchema, insertChatMessageSchema } from "@shared/schema";
import { z } from "zod";

const createSessionSchema = insertPitchDeckSessionSchema.extend({
  userId: z.string().optional(),
});

const updateSessionSchema = z.object({
  currentSlide: z.number().min(1).max(8).optional(),
  calculatorData: z.any().optional(),
});

const createCalculationSchema = insertRoiCalculationSchema.extend({
  sessionId: z.string(),
});

const askQuestionSchema = z.object({
  question: z.string().min(1),
  sessionId: z.string(),
  currentSlide: z.number().min(1).max(8),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Create or get pitch deck session
  app.post("/api/sessions", async (req, res) => {
    try {
      const sessionData = createSessionSchema.parse(req.body);
      const session = await storage.createPitchDeckSession(sessionData);
      res.json(session);
    } catch (error: any) {
      res.status(400).json({ message: "Invalid session data", error: error?.message || "Unknown error" });
    }
  });

  // Get session by ID
  app.get("/api/sessions/:id", async (req, res) => {
    try {
      const session = await storage.getPitchDeckSession(req.params.id);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      res.json(session);
    } catch (error: any) {
      res.status(500).json({ message: "Failed to get session", error: error?.message || "Unknown error" });
    }
  });

  // Update session
  app.patch("/api/sessions/:id", async (req, res) => {
    try {
      const updates = updateSessionSchema.parse(req.body);
      const session = await storage.updatePitchDeckSession(req.params.id, updates);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      res.json(session);
    } catch (error: any) {
      res.status(400).json({ message: "Invalid update data", error: error?.message || "Unknown error" });
    }
  });

  // Calculate ROI
  app.post("/api/roi/calculate", async (req, res) => {
    try {
      const calculationData = createCalculationSchema.parse(req.body);
      
      // ROI calculation logic
      const { investmentAmount, successProbability, investmentDuration, marketScenario } = calculationData;
      
      // Determine multiplier based on scenario and probability
      let baseMultiplier = 1;
      switch (marketScenario) {
        case "conservative":
          baseMultiplier = successProbability > 60 ? 3 : (successProbability > 40 ? 2.5 : 2);
          break;
        case "moderate":
          baseMultiplier = successProbability > 60 ? 7 : (successProbability > 40 ? 5 : 3);
          break;
        case "aggressive":
          baseMultiplier = successProbability > 60 ? 15 : (successProbability > 40 ? 10 : 5);
          break;
        default:
          baseMultiplier = 5;
      }
      
      // Apply success probability adjustment
      const adjustedMultiplier = baseMultiplier * (successProbability / 100);
      
      const totalReturn = investmentAmount * adjustedMultiplier;
      const netProfit = totalReturn - investmentAmount;
      const annualRoi = ((Math.pow(adjustedMultiplier, 1/investmentDuration) - 1) * 100);
      
      const calculation = await storage.createRoiCalculation({
        ...calculationData,
        totalReturn,
        netProfit,
        roiMultiple: adjustedMultiplier,
        annualRoi,
      });
      
      res.json(calculation);
    } catch (error: any) {
      res.status(400).json({ message: "Invalid calculation data", error: error?.message || "Unknown error" });
    }
  });

  // Get ROI calculations for session
  app.get("/api/sessions/:sessionId/calculations", async (req, res) => {
    try {
      const calculations = await storage.getRoiCalculationsBySession(req.params.sessionId);
      res.json(calculations);
    } catch (error: any) {
      res.status(500).json({ message: "Failed to get calculations", error: error?.message || "Unknown error" });
    }
  });

  // Ask AI question
  app.post("/api/ai/ask", async (req, res) => {
    try {
      const { question, sessionId, currentSlide } = askQuestionSchema.parse(req.body);
      
      const context: PitchDeckContext = {
        currentSlide,
        slideName: `Slide ${currentSlide}`,
        companyName: "TechVenture AI",
        industry: "AI Automation Solutions",
      };
      
      const aiResponse = await generateAIResponse(question, context);
      
      // Save chat message
      await storage.createChatMessage({
        sessionId,
        message: question,
        response: aiResponse.response,
        slideContext: currentSlide,
      });
      
      res.json(aiResponse);
    } catch (error: any) {
      res.status(400).json({ message: "Failed to process AI request", error: error?.message || "Unknown error" });
    }
  });

  // Get chat history for session
  app.get("/api/sessions/:sessionId/chat", async (req, res) => {
    try {
      const messages = await storage.getChatMessagesBySession(req.params.sessionId);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ message: "Failed to get chat history", error: error?.message || "Unknown error" });
    }
  });

  // Get contextual suggestions for current slide
  app.get("/api/ai/suggestions/:slideNumber", async (req, res) => {
    try {
      const slideNumber = parseInt(req.params.slideNumber);
      if (slideNumber < 1 || slideNumber > 8) {
        return res.status(400).json({ message: "Invalid slide number" });
      }
      
      const suggestions = await generateContextualSuggestions(slideNumber);
      res.json({ suggestions });
    } catch (error: any) {
      res.status(500).json({ message: "Failed to generate suggestions", error: error?.message || "Unknown error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
