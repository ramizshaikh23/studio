'use server';

/**
 * @fileOverview Generates a caption for a video.
 *
 * - generateCaptionFromVideo - A function that generates a caption for a video.
 * - GenerateCaptionFromVideoInput - The input type for the generateCaptionFromVideo function.
 * - GenerateCaptionFromVideoOutput - The return type for the generateCaptionFromVideo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCaptionFromVideoInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      'A video, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
  style: z
    .enum(['brief', 'detailed', 'formal', 'safe'])
    .default('brief')
    .describe('The desired style of the caption.'),
});
export type GenerateCaptionFromVideoInput = z.infer<
  typeof GenerateCaptionFromVideoInputSchema
>;

const GenerateCaptionFromVideoOutputSchema = z.object({
  caption: z.string().describe('The generated caption for the video.'),
  confidenceScore: z
    .number()
    .describe('The confidence score of the generated caption.'),
  attentionMapDataUri: z
    .string()
    .optional()
    .describe(
      'A data URI containing the attention map visualization, if available.'
    ),
});
export type GenerateCaptionFromVideoOutput = z.infer<
  typeof GenerateCaptionFromVideoOutputSchema
>;

export async function generateCaptionFromVideo(
  input: GenerateCaptionFromVideoInput
): Promise<GenerateCaptionFromVideoOutput> {
  return generateCaptionFromVideoFlow(input);
}

const generateCaptionFromVideoPrompt = ai.definePrompt({
  name: 'generateCaptionFromVideoPrompt',
  input: {schema: GenerateCaptionFromVideoInputSchema},
  output: {schema: GenerateCaptionFromVideoOutputSchema},
  prompt: `You are an AI video captioning expert. Generate a caption for the video based on the following information.

Video: {{media url=videoDataUri}}

Style: {{{style}}}

Instructions: The caption should be {{style}}.

Output a JSON object with the caption, a confidence score, and an optional attention map. The confidence score should be a number between 0 and 1. If an attention map is generated, it should be returned as a data URI. Make sure to return valid JSON.`,
});

const generateCaptionFromVideoFlow = ai.defineFlow(
  {
    name: 'generateCaptionFromVideoFlow',
    inputSchema: GenerateCaptionFromVideoInputSchema,
    outputSchema: GenerateCaptionFromVideoOutputSchema,
  },
  async input => {
    const {output} = await generateCaptionFromVideoPrompt(input);
    if (!output) {
      return { caption: 'Could not generate a caption for this video.', confidenceScore: 0 };
    }
    return output;
  }
);
