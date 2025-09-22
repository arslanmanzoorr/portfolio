'use server';

/**
 * @fileOverview Generates sample testimonials for an AI automation specialist.
 *
 * - generateTestimonials - A function that generates testimonials.
 * - GenerateTestimonialsInput - The input type for the generateTestimonials function.
 * - GenerateTestimonialsOutput - The return type for the generateTestimonials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTestimonialsInputSchema = z.object({
  skills: z
    .string()
    .describe('A comma-separated list of skills and expertise of the AI automation specialist.'),
  experience: z
    .string()
    .describe('A description of the AI automation specialist\'s experience and accomplishments.'),
});
export type GenerateTestimonialsInput = z.infer<typeof GenerateTestimonialsInputSchema>;

const GenerateTestimonialsOutputSchema = z.object({
  testimonials: z
    .array(z.string())
    .describe('An array of generated testimonials based on the provided skills and experience.'),
});
export type GenerateTestimonialsOutput = z.infer<typeof GenerateTestimonialsOutputSchema>;

export async function generateTestimonials(input: GenerateTestimonialsInput): Promise<GenerateTestimonialsOutput> {
  return generateTestimonialsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTestimonialsPrompt',
  input: {schema: GenerateTestimonialsInputSchema},
  output: {schema: GenerateTestimonialsOutputSchema},
  prompt: `You are an AI assistant tasked with generating realistic and compelling testimonials for an AI automation specialist.

  The specialist has the following skills: {{{skills}}}
  The specialist has the following experience: {{{experience}}}

  Generate three distinct testimonials that highlight the specialist's expertise and the positive impact they've had on their clients' businesses. Each testimonial should be no more than two sentences long.

  Format your response as a JSON array of strings.`,
  config: {
    safetySettings: [
      {category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH'},
      {category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE'},
      {category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE'},
      {category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_LOW_AND_ABOVE'},
    ],
  },
});

const generateTestimonialsFlow = ai.defineFlow(
  {
    name: 'generateTestimonialsFlow',
    inputSchema: GenerateTestimonialsInputSchema,
    outputSchema: GenerateTestimonialsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
