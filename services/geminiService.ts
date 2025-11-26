import { GoogleGenAI, Type, Schema, FunctionDeclaration } from "@google/genai";
import { Language, Recipe, NutritionalInfo, RestaurantResult } from "../types";

// Helper to sanitize base64
const cleanBase64 = (b64: string) => b64.replace(/^data:image\/\w+;base64,/, "");

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// 1. Analyze Fridge and Suggest Recipe
export const analyzeFridgeAndSuggestRecipe = async (
  base64Image: string,
  language: Language
): Promise<Omit<Recipe, 'id' | 'createdAt' | 'imageUrl'>> => {

  const isUrdu = language === Language.URDU;
  
  const prompt = isUrdu 
    ? `Is fridge ki tasveer ko dekhein. Jo ingredients available hain unka use karke ek mazedaar recipe suggest karein. 
       Output STRICT JSON format mein hona chahiye. 
       Recipe ka naam (title), tafseel (description), ajzaa (ingredients), tarkeeb (instructions), aur nutritional info shamil karein.
       Roman Urdu mein likhein.`
    : `Analyze this fridge image. Identify available ingredients and suggest ONE creative, delicious recipe using them.
       Output in STRICT JSON format.
       Include title, description, ingredients list, instructions list, and nutritional info.`;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      description: { type: Type.STRING },
      ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
      instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
      nutrition: {
        type: Type.OBJECT,
        properties: {
          calories: { type: Type.STRING },
          protein: { type: Type.STRING },
          carbs: { type: Type.STRING },
          fat: { type: Type.STRING },
        },
        required: ["calories", "protein", "carbs", "fat"]
      }
    },
    required: ["title", "description", "ingredients", "instructions", "nutrition"]
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: cleanBase64(base64Image) } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as Omit<Recipe, 'id' | 'createdAt' | 'imageUrl'>;
  } catch (error) {
    console.error("Recipe generation failed:", error);
    throw error;
  }
};

// 2. Generate Recipe Image
export const generateRecipeImage = async (title: string, description: string): Promise<string> => {
  try {
    const prompt = `A professional food photography shot of ${title}. ${description}. High resolution, appetizing, studio lighting.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [{ text: prompt }] },
      config: {
        // No responseMimeType for image generation models like this usually, but let's stick to defaults
      }
    });

    // Extract image from parts
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    // Fallback if no image found (shouldn't happen on success)
    return "https://picsum.photos/800/600"; 
  } catch (error) {
    console.error("Image generation failed:", error);
    return "https://picsum.photos/800/600"; // Fallback placeholder
  }
};

// 3. Find Nearby Restaurants
export const findNearbyRestaurants = async (
  recipeName: string, 
  location: GeolocationCoordinates
): Promise<RestaurantResult[]> => {
  try {
    const prompt = `Find restaurants nearby that serve ${recipeName}. Return a list of places.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts: [{ text: prompt }] },
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
            retrievalConfig: {
                latLng: {
                    latitude: location.latitude,
                    longitude: location.longitude
                }
            }
        }
      }
    });

    // Parse Grounding Chunks
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const results: RestaurantResult[] = [];

    // Extract map data
    chunks.forEach(chunk => {
      if (chunk.web?.uri && chunk.web?.title) {
         results.push({
             name: chunk.web.title,
             address: "View on Map",
             uri: chunk.web.uri
         })
      }
    });
    
    // Sometimes maps grounding returns text that we can't easily parse as struct, 
    // but the chunks are the reliable way to get links. 
    // If chunks are empty, the model might just be talking text.
    // Let's filter for unique URIs.
    const uniqueResults = results.filter((v,i,a)=>a.findIndex(t=>(t.uri === v.uri))===i);

    return uniqueResults.slice(0, 5); // Return top 5
  } catch (error) {
    console.error("Restaurant search failed:", error);
    return [];
  }
};