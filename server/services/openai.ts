import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "demo_key" 
});

export interface PitchDeckContext {
  currentSlide: number;
  slideName: string;
  companyName: string;
  industry: string;
}

export interface AIResponse {
  response: string;
  confidence: number;
  suggestedFollowups: string[];
}

const PITCH_DECK_CONTEXT = {
  companyName: "TechVenture AI",
  industry: "AI Automation Solutions",
  slides: [
    { id: 1, name: "Problem Statement", content: "Current AI development is fragmented, expensive, and inaccessible to 85% of businesses" },
    { id: 2, name: "Solution Overview", content: "AI-powered automation platform that democratizes AI for SMBs" },
    { id: 3, name: "Market Opportunity", content: "$2.5B TAM, 34% CAGR, targeting SMBs with 10-500 employees" },
    { id: 4, name: "Business Model", content: "SaaS subscription + revenue sharing model" },
    { id: 5, name: "Competitive Analysis", content: "Unique positioning in no-code AI automation space" },
    { id: 6, name: "Financial Projections", content: "5-year projections showing path to profitability" },
    { id: 7, name: "Team & Advisors", content: "Experienced leadership team with AI and enterprise backgrounds" },
    { id: 8, name: "Investment Ask", content: "$2M Series A for product development and market expansion" }
  ]
};

export async function generateAIResponse(
  question: string,
  context: PitchDeckContext
): Promise<AIResponse> {
  try {
    const slideInfo = PITCH_DECK_CONTEXT.slides.find(s => s.id === context.currentSlide);
    
    const systemPrompt = `You are an AI investment advisor helping investors understand TechVenture AI's pitch deck. 
    
    Company Context:
    - Company: ${PITCH_DECK_CONTEXT.companyName}
    - Industry: ${PITCH_DECK_CONTEXT.industry}
    - Current Slide: ${slideInfo?.name || 'Unknown'}
    - Slide Content: ${slideInfo?.content || 'No content available'}
    
    Provide detailed, professional responses that would help an investor make informed decisions. 
    Be specific with numbers, market data, and business insights when relevant.
    
    Respond in JSON format with:
    {
      "response": "detailed answer to the question",
      "confidence": 0.95,
      "suggestedFollowups": ["follow-up question 1", "follow-up question 2", "follow-up question 3"]
    }`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: question }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 800
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      response: result.response || "I'm sorry, I couldn't generate a response to that question.",
      confidence: Math.max(0, Math.min(1, result.confidence || 0.8)),
      suggestedFollowups: result.suggestedFollowups || []
    };
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("Failed to generate AI response. Please try again.");
  }
}

export async function generateContextualSuggestions(slideNumber: number): Promise<string[]> {
  try {
    const slideInfo = PITCH_DECK_CONTEXT.slides.find(s => s.id === slideNumber);
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `Generate 4 relevant investor questions for the "${slideInfo?.name}" slide of TechVenture AI's pitch deck. 
          Focus on questions that investors would typically ask about this topic.
          
          Respond in JSON format: { "questions": ["question1", "question2", "question3", "question4"] }`
        },
        {
          role: "user",
          content: `Current slide: ${slideInfo?.name} - ${slideInfo?.content}`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.8,
      max_tokens: 400
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result.questions || [
      "What's the market size?",
      "Who are your competitors?",
      "How do you make money?",
      "What's your growth strategy?"
    ];
  } catch (error) {
    console.error("Failed to generate suggestions:", error);
    return [
      "What's the total addressable market?",
      "How do you differentiate from competitors?",
      "What's your revenue model?",
      "What are the key risks?"
    ];
  }
}
