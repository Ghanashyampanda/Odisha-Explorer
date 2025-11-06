
/**
 * @fileoverview This file initializes the Genkit AI singleton. It should be
 * imported by any file that needs to interact with Genkit.
 */
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

// In a real-world app, you would almost certainly have this configured in your
// environment.
// process.env.GENKIT_ENV = 'dev';

// Note that we don't pass any configuration here. Genkit will automatically
// detect and use the GOOGLE_API_KEY or GEMINI_API_KEY environment variable.
export const ai = genkit({
  plugins: [
    googleAI(), // No apiVersion specified to use the stable v1 API.
  ],
});
