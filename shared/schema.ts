import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const pitchDeckSessions = pgTable("pitch_deck_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  currentSlide: integer("current_slide").notNull().default(1),
  deckTemplate: text("deck_template").notNull().default("problem_solution"),
  companyName: text("company_name").notNull().default("TechVenture AI"),
  industry: text("industry").notNull().default("AI Automation Solutions"),
  contextTags: jsonb("context_tags").default([]),
  investorQuestions: jsonb("investor_questions").default([]),
  calculatorData: jsonb("calculator_data"),
  chatHistory: jsonb("chat_history").default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const roiCalculations = pgTable("roi_calculations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").references(() => pitchDeckSessions.id),
  investmentAmount: real("investment_amount").notNull(),
  successProbability: real("success_probability").notNull(),
  investmentDuration: integer("investment_duration").notNull(),
  marketScenario: text("market_scenario").notNull(),
  totalReturn: real("total_return").notNull(),
  netProfit: real("net_profit").notNull(),
  roiMultiple: real("roi_multiple").notNull(),
  annualRoi: real("annual_roi").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").references(() => pitchDeckSessions.id),
  message: text("message").notNull(),
  response: text("response").notNull(),
  slideContext: integer("slide_context"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertPitchDeckSessionSchema = createInsertSchema(pitchDeckSessions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertRoiCalculationSchema = createInsertSchema(roiCalculations).omit({
  id: true,
  createdAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type PitchDeckSession = typeof pitchDeckSessions.$inferSelect;
export type InsertPitchDeckSession = z.infer<typeof insertPitchDeckSessionSchema>;
export type RoiCalculation = typeof roiCalculations.$inferSelect;
export type InsertRoiCalculation = z.infer<typeof insertRoiCalculationSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
