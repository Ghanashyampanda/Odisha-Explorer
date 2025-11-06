import { ai } from '@/ai/genkit';
import { getAttractions, getFoods } from '@/lib/data';
import { z } from 'zod';

export const findAttractions = ai.defineTool(
    {
      name: 'findAttractions',
      description: 'Finds attractions in Odisha based on a query, type, or district.',
      inputSchema: z.object({
        query: z.string().optional().describe('A search term to look for in the attraction name, description, or type.'),
        district: z.string().optional().describe('The district to filter attractions by (e.g., "Puri", "Khordha").'),
        type: z.string().optional().describe('The type of attraction to filter by (e.g., "temple", "beach", "wildlife").'),
      }),
      outputSchema: z.array(z.object({
        id: z.string(),
        name: z.string(),
        type: z.string(),
        district: z.string(),
        short_desc: z.string(),
      })),
    },
    async ({ query, district, type }) => {
        let attractions = await getAttractions();
        if (query) {
            attractions = attractions.filter(a => 
                a.name.toLowerCase().includes(query.toLowerCase()) || 
                a.short_desc.toLowerCase().includes(query.toLowerCase())
            );
        }
        if (district) {
            attractions = attractions.filter(a => a.location.district.toLowerCase() === district.toLowerCase());
        }
        if (type) {
            attractions = attractions.filter(a => a.type.toLowerCase() === type.toLowerCase());
        }
        return attractions.map(({ id, name, type, location, short_desc }) => ({ id, name, type, district: location.district, short_desc }));
    }
);

export const findFoods = ai.defineTool(
    {
        name: 'findFoods',
        description: 'Finds local Odia foods based on a query.',
        inputSchema: z.object({
            query: z.string().describe('The name of the food to search for.'),
        }),
        outputSchema: z.array(z.object({
            id: z.string(),
            name: z.string(),
            description: z.string(),
            origin: z.string(),
        })),
    },
    async ({ query }) => {
        const foods = await getFoods();
        return foods
            .filter(f => f.name.toLowerCase().includes(query.toLowerCase()))
            .map(({ id, name, description, origin }) => ({ id, name, description, origin }));
    }
);
