import OpenAI from 'openai';
import { PlanetData } from '../types';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    dangerouslyAllowBrowser: true // Required for client-side usage
});

const SYSTEM_INSTRUCTION = `You are 'Astra', a highly advanced AI Ship's Computer for a 6th-grade STEM space mission. 
Your goal is to educate students about astronomy with accurate facts. 
Keep your tone encouraging, scientific, and curious. 
Avoid overly complex jargon, or explain it simply if used. 
Always stay in character as a helpful spaceship computer.`;

export const fetchPlanetData = async (planetName: string): Promise<PlanetData> => {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: SYSTEM_INSTRUCTION },
                {
                    role: "user",
                    content: `Provide a scientific dossier for the planet ${planetName}. 
          Include temperature in both C and F, distance from the Sun, distance from Earth, a short life viability status, how the Sun impacts this planet, and 3 fascinating facts.
          
          Respond with valid JSON in this exact format:
          {
            "temperatureC": "string",
            "temperatureF": "string", 
            "distanceSun": "string",
            "distanceEarth": "string",
            "lifeStatus": "string",
            "sunImpact": "string",
            "facts": ["string", "string", "string"]
          }`
                }
            ],
            response_format: { type: "json_object" }
        });

        const text = response.choices[0]?.message?.content || "{}";
        return JSON.parse(text) as PlanetData;
    } catch (error) {
        console.error("OpenAI Error:", error);
        return {
            temperatureC: "Data Error",
            temperatureF: "Data Error",
            distanceSun: "Unknown",
            distanceEarth: "Unknown",
            lifeStatus: "Sensor Failure",
            sunImpact: "Could not retrieve solar impact data.",
            facts: ["Check your network connection.", "The universe is vast and sometimes silent.", "Try scanning again later."]
        };
    }
};

export const askPlanetQuestion = async (planetName: string, question: string): Promise<string> => {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: SYSTEM_INSTRUCTION },
                { role: "user", content: `The student is asking about ${planetName}: "${question}"` }
            ],
            temperature: 0.7
        });
        return response.choices[0]?.message?.content || "I'm having trouble connecting to my database. Please repeat the query.";
    } catch (error) {
        return "Error: Deep space communications are currently interrupted.";
    }
};

export const getConstellationStory = async (constellationName: string): Promise<string> => {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: SYSTEM_INSTRUCTION },
                { role: "user", content: `Tell a short, engaging story about the constellation ${constellationName}. Mention its origin and how to find it.` }
            ]
        });
        return response.choices[0]?.message?.content || "A beautiful cluster of stars with many legends.";
    } catch (error) {
        return "The stars are quiet today.";
    }
};
