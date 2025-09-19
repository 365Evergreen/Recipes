
import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
    type: Type.OBJECT,
    properties: {
        recipeName: {
            type: Type.STRING,
            description: "The name of the recipe. Should be creative and appealing."
        },
        description: {
            type: Type.STRING,
            description: "A brief, enticing description of the dish."
        },
        prepTime: {
            type: Type.STRING,
            description: "Estimated preparation time (e.g., '15 minutes')."
        },
        cookTime: {
            type: Type.STRING,
            description: "Estimated cooking time (e.g., '30 minutes')."
        },
        servings: {
            type: Type.STRING,
            description: "The number of servings the recipe yields (e.g., '4 servings')."
        },
        ingredients: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING
            },
            description: "A list of all ingredients required for the recipe, including quantities. Include both the provided ingredients and any suggested additions."
        },
        instructions: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING
            },
            description: "Step-by-step cooking instructions."
        },
        proTip: {
            type: Type.STRING,
            description: "An optional professional tip for making the dish even better."
        },
    },
    required: ["recipeName", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions"],
};

export const generateRecipe = async (ingredients: string): Promise<Recipe> => {
    const prompt = `
        You are a creative and experienced chef. Your task is to create a delicious and easy-to-follow recipe based on a list of ingredients provided by a user.
        
        The user has these ingredients available: ${ingredients}.
        
        Please adhere to the following rules:
        1. The primary ingredients in the recipe must come from the user's list.
        2. You can suggest a small number (1-3) of common pantry staples (like oil, salt, pepper, flour, water, spices) if they are essential for the recipe. Clearly list these.
        3. The recipe should be practical for a home cook.
        4. Provide a creative name, a short description, prep time, cook time, servings, a list of ingredients with quantities, and clear, step-by-step instructions.
        5. If possible, add a "Pro Tip" for an extra touch.
        
        Generate a recipe based on these instructions.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: recipeSchema,
                temperature: 0.8,
            },
        });

        const responseText = response.text.trim();
        if (!responseText) {
            throw new Error("Received an empty response from the AI. The ingredients might be too unusual. Please try a different combination.");
        }

        const recipe: Recipe = JSON.parse(responseText);
        return recipe;

    } catch (error) {
        console.error("Error generating recipe:", error);
        throw new Error("Failed to generate a recipe. The AI might be busy, or there might be an issue with the ingredients provided. Please try again later.");
    }
};
