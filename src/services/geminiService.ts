import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface PlanTripParams {
  destination: string;
  mode: 'agency' | 'self';
  preferences: {
    budget: string;
    interests: string[];
    transport: string;
    dates?: { start: string; end: string };
  };
}

export async function planTrip(params: PlanTripParams) {
  const { destination, mode, preferences } = params;
  const { start, end } = preferences.dates || {};
  
  const systemInstruction = `You are OdysseyAI, an elite travel planner specializing in real-world bookings and logistics.
  Construct a detailed, actionable trip itinerary for ${destination}.
  Period: ${start && end ? `${start} to ${end}` : 'General Season'}.
  Mode: ${mode === 'agency' ? 'Agency Led' : 'Self-Planned'}.
  Budget: ${preferences.budget}.
  Interests: ${preferences.interests.join(', ')}.
  Preferred Transport: ${preferences.transport}.
  
  CRITICAL: You MUST use the Google Search tool to find REAL travel agencies, REAL hotels with current ratings, and REAL restaurants. 
  Adjust recommendations based on the SEASONAL context of the specified dates (e.g., if it's winter, suggest snow activities; if summer, coastal).
  
  Format the response as a JSON object with:
  - title: A catchy trip title.
  - summary: A brief summary of the trip highlighting unique gems and seasonal advice.
  - itinerary: Array of objects (day: string, activities: string, details: string).
  - agencies: (If mode is agency) Array of 3 REAL agencies (name, rates: string like '$XXX/pp', facilities: string array, specialty: string, website: string URL).
  - recommendations: (If mode is self) Object with:
    - hotels: Array of 3 REAL hotels (name, highlight: unique feature, rating: string like '4.8', website: string URL).
    - restaurants: Array of 3 REAL dining spots (name, cuisine: string).
    - itinerary: Array of 5-7 days with 'day', 'activities', 'details'.
    - locations: Array of 5-7 REAL points of interest (name).
  - route: Object (summary: string) describing the most efficient real-world travel path.
  - imagery_prompts: 5 descriptive prompts for generating travel photography.
  - video_url: A REAL YouTube video ID for a travel guide of this destination (e.g. 'https://www.youtube.com/watch?v=VIDEO_ID'). USE ONLY WELL-KNOWN CHANNELS (Expedia, Rick Steves, Vagabrothers).
  
  Ensure all 'facilities' fields are ALWAYS arrays of strings. Ensure all 'website' fields are valid reachable URLs.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Plan a trip to ${destination}. Provide the response in JSON format.`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      tools: [
        { googleSearch: {} }
      ]
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    throw new Error("Failed to generate plan");
  }
}

export async function generateDestinationImage(prompt: string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: prompt,
  });
  
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}
