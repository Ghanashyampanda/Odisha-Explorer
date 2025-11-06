
'use server';
/**
 * @fileOverview An AI flow for generating personalized travel itineraries for Odisha.
 *
 * - generateItinerary - A function that creates a travel plan based on user preferences.
 * - ItineraryInput - The input type for the generateItinerary function.
 * - ItineraryOutput - The return type for the generateItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { findAttractions, findFoods } from '@/ai/tools';
import { googleAI } from '@genkit-ai/googleai';

// Define input schema with Zod for validation and type safety
const ItineraryInputSchema = z.object({
  duration: z.number().min(1).max(10).describe('Number of days for the trip.'),
  interests: z.array(z.string()).min(1, { message: "Please select at least one interest." }).describe('List of user interests (e.g., temples, beaches, wildlife).'),
  budget: z.enum(['budget', 'mid-range', 'luxury']).describe('The user\'s travel budget.'),
});
export type ItineraryInput = z.infer<typeof ItineraryInputSchema>;

// Define the output schema for a single activity
const ActivitySchema = z.object({
  time: z.string().describe('e.g., "Morning", "Afternoon", "Evening"'),
  description: z.string().describe('A 2-3 sentence engaging description of the activity.'),
  attractionId: z.string().optional().describe('The ID of the related attraction, if applicable.'),
});

const SuggestionSchema = z.object({
    name: z.string().describe("The name of the hotel or restaurant."),
    reason: z.string().describe("A brief, 1-sentence reason for the suggestion, mentioning the budget match."),
});

// Define the output schema for a single day in the itinerary
const DayPlanSchema = z.object({
  day: z.number().describe('The day number (e.g., 1, 2, 3).'),
  theme: z.string().describe('A creative theme for the day (e.g., "Spiritual Bhubaneswar", "Coastal Wonders").'),
  activities: z.array(ActivitySchema).describe('A list of activities for the day.'),
  hotelSuggestion: SuggestionSchema.optional().describe("A suggestion for a hotel for the day's location. This is OPTIONAL; if you cannot find a suitable one, do not include it."),
  restaurantSuggestion: SuggestionSchema.optional().describe("A suggestion for a restaurant for lunch or dinner. This is OPTIONAL; if you cannot find a suitable one, do not include it."),
});

// Define the final output schema for the entire itinerary
const ItineraryOutputSchema = z.object({
  itinerary: z.array(DayPlanSchema).describe('The full, day-by-day travel itinerary.'),
});
export type ItineraryOutput = z.infer<typeof ItineraryOutputSchema>;


// This is the rebuilt, simplified function to be called from your components.
export async function generateItinerary(input: ItineraryInput): Promise<ItineraryOutput> {
  const prompt = `You are an expert travel planner for Odisha, India. Your task is to create a personalized, engaging, and practical itinerary based on the user's preferences.

User Preferences:
- Duration: ${input.duration} days
- Interests: ${input.interests.join(', ')}
- Budget: ${input.budget}

Your Goal:
- Use the findAttractions and findFoods tools to discover relevant places and dishes for the itinerary.
- Create a day-by-day itinerary for the specified duration.
- Each day should have a creative theme.
- For each day, suggest 2-3 activities (morning, afternoon, evening).
- Activities should align with the user's interests and budget.
- Group activities geographically to minimize travel time. Start in one city (e.g., Bhubaneswar) and move logically to another (e.g., Puri) on subsequent days.
- For each day, you MAY provide one hotel suggestion and one restaurant suggestion that fits the user's budget and the day's location. This is OPTIONAL; if you cannot find a suitable one, do not include it. The reasons should be concise.
- Write compelling, 2-3 sentence descriptions for each activity.
- Suggest specific local foods to try, especially for evening activities or lunch, using the findFoods tool.
- **Crucially**, if an activity is directly related to a known attraction found with your tools, you MUST include the 'attractionId' in the final output.

Generate the itinerary now.`;

    const {output} = await ai.generate({
        model: googleAI.model('gemini-1.5-flash-latest'),
        prompt: prompt,
        tools: [findAttractions, findFoods],
        output: {
            format: 'json',
            schema: ItineraryOutputSchema,
        },
        config: {
            temperature: 0.7,
        },
    });

    if (!output) {
      throw new Error('Failed to generate an itinerary.');
    }
    return output;
}
