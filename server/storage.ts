import { type User, type InsertUser, type PitchDeckSession, type InsertPitchDeckSession, type RoiCalculation, type InsertRoiCalculation, type ChatMessage, type InsertChatMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createPitchDeckSession(session: InsertPitchDeckSession): Promise<PitchDeckSession>;
  getPitchDeckSession(id: string): Promise<PitchDeckSession | undefined>;
  updatePitchDeckSession(id: string, updates: Partial<PitchDeckSession>): Promise<PitchDeckSession | undefined>;
  
  createRoiCalculation(calculation: InsertRoiCalculation): Promise<RoiCalculation>;
  getRoiCalculationsBySession(sessionId: string): Promise<RoiCalculation[]>;
  
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatMessagesBySession(sessionId: string): Promise<ChatMessage[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private pitchDeckSessions: Map<string, PitchDeckSession>;
  private roiCalculations: Map<string, RoiCalculation>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.users = new Map();
    this.pitchDeckSessions = new Map();
    this.roiCalculations = new Map();
    this.chatMessages = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createPitchDeckSession(insertSession: InsertPitchDeckSession): Promise<PitchDeckSession> {
    const id = randomUUID();
    const session: PitchDeckSession = {
      id,
      userId: insertSession.userId || null,
      currentSlide: insertSession.currentSlide || 1,
      deckTemplate: (insertSession as any).deckTemplate || "problem_solution",
      companyName: (insertSession as any).companyName || "TechVenture AI",
      industry: (insertSession as any).industry || "AI Automation Solutions",
      contextTags: (insertSession as any).contextTags || [],
      investorQuestions: (insertSession as any).investorQuestions || [],
      calculatorData: insertSession.calculatorData || null,
      chatHistory: insertSession.chatHistory || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.pitchDeckSessions.set(id, session);
    return session;
  }

  async getPitchDeckSession(id: string): Promise<PitchDeckSession | undefined> {
    return this.pitchDeckSessions.get(id);
  }

  async updatePitchDeckSession(id: string, updates: Partial<PitchDeckSession>): Promise<PitchDeckSession | undefined> {
    const session = this.pitchDeckSessions.get(id);
    if (!session) return undefined;
    
    const updatedSession = { ...session, ...updates, updatedAt: new Date() };
    this.pitchDeckSessions.set(id, updatedSession);
    return updatedSession;
  }

  async createRoiCalculation(insertCalculation: InsertRoiCalculation): Promise<RoiCalculation> {
    const id = randomUUID();
    const calculation: RoiCalculation = {
      id,
      sessionId: insertCalculation.sessionId || null,
      investmentAmount: insertCalculation.investmentAmount,
      successProbability: insertCalculation.successProbability,
      investmentDuration: insertCalculation.investmentDuration,
      marketScenario: insertCalculation.marketScenario,
      totalReturn: insertCalculation.totalReturn,
      netProfit: insertCalculation.netProfit,
      roiMultiple: insertCalculation.roiMultiple,
      annualRoi: insertCalculation.annualRoi,
      createdAt: new Date(),
    };
    this.roiCalculations.set(id, calculation);
    return calculation;
  }

  async getRoiCalculationsBySession(sessionId: string): Promise<RoiCalculation[]> {
    return Array.from(this.roiCalculations.values()).filter(
      (calc) => calc.sessionId === sessionId,
    );
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      id,
      sessionId: insertMessage.sessionId || null,
      message: insertMessage.message,
      response: insertMessage.response,
      slideContext: insertMessage.slideContext || null,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async getChatMessagesBySession(sessionId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values()).filter(
      (msg) => msg.sessionId === sessionId,
    );
  }
}

export const storage = new MemStorage();
