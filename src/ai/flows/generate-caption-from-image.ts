'use server';

/**
 * @fileOverview Generates a caption for an image.
 *
 * - generateCaptionFromImage - A function that generates a caption for an image.
 * - GenerateCaptionFromImageInput - The input type for the generateCaptionFromImage function.
 * - GenerateCaptionFromImageOutput - The return type for the generateCaptionFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCaptionFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo to generate a caption for, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'  ),
  style: z.enum(['brief', 'detailed', 'formal', 'safe']).default('brief').describe('The style of the caption.'),
});
export type GenerateCaptionFromImageInput = z.infer<typeof GenerateCaptionFromImageInputSchema>;

const GenerateCaptionFromImageOutputSchema = z.object({
  caption: z.string().describe('The generated caption for the image.'),
  confidenceScore: z.number().describe('The confidence score of the generated caption.'),
});
export type GenerateCaptionFromImageOutput = z.infer<typeof GenerateCaptionFromImageOutputSchema>;

export async function generateCaptionFromImage(input: GenerateCaptionFromImageInput): Promise<GenerateCaptionFromImageOutput> {
  return generateCaptionFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCaptionFromImagePrompt',
  input: {schema: GenerateCaptionFromImageInputSchema},
  output: {schema: GenerateCaptionFromImageOutputSchema},
  prompt: `You are an AI that generates captions for images. You will be given an image and a style, and you will generate a caption for the image that matches the style.

Here are the possible styles:
- brief: A concise caption.
- detailed: A verbose caption.
- formal: A professional caption.
- safe: A caption that avoids controversial topics.

Style: {{{style}}}
Image: {{media url=photoDataUri}}

Please generate a caption for the image. Also provide a confidence score between 0 and 1 for the caption. Return your answer as a JSON object. Ensure the "caption" and "confidenceScore" fields are populated.
`,
});

const generateCaptionFromImageFlow = ai.defineFlow(
  {
    name: 'generateCaptionFromImageFlow',
    inputSchema: GenerateCaptionFromImageInputSchema,
    outputSchema: GenerateCaptionFromImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      return { caption: 'Could not generate a caption for this image.', confidenceScore: 0 };
    }
    return output;
  }
);
