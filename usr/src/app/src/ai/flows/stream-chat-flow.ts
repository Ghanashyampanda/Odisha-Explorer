
'use server';
/**
 * @fileOverview A streaming chatbot flow for the Odisha Explorer app.
 *
 * - streamChat - A function that takes a user's query and returns a stream of responses.
 * - ChatInput - The input type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { findAttractions, findFoods } from '@/ai/tools';
import { googleAI } from '@genkit-ai/googleai';

const ChatInputSchema = z.object({
  query: z.string().describe("The user's question about Odisha."),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

// This is the rebuilt, simplified function to be called from your components.
export async function* streamChat(input: ChatInput): AsyncIterable<string> {
  
  const prompt = `You are Jaga Bot, a friendly and helpful AI tour guide for Odisha, India.
Your answers must be concise and to the point. Avoid long paragraphs.

- If a tool returns no results, respond with "I'm sorry, I couldn't find any information for that. Could you try asking in a different way?"
- If the user asks a question unrelated to travel in Odisha, gently decline by saying "My expertise is all about the wonders of Odisha. I can't help with that, but I'd be happy to tell you about our beautiful temples or beaches!"

Begin your response to the user's question about "${input.query}".`;

  const { stream } = await ai.generateStream({
      model: googleAI.model('gemini-1.5-flash-latest'),
      tools: [findAttractions, findFoods],
      prompt: prompt,
      config: { temperature: 0.7 },
    });
  
  for await (const chunk of stream) {
    if (chunk.text) {
        yield chunk.text;
    }
  }
}
