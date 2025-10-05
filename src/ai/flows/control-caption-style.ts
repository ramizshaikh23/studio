'use server';

/**
 * @fileOverview This file defines a Genkit flow for controlling the style of generated captions.
 *
 * It allows users to select a style (e.g., brief, detailed, formal) to tailor the caption to their specific needs.
 *
 * @interface ControlCaptionStyleInput - The input type for the controlCaptionStyle function.
 * @interface ControlCaptionStyleOutput - The output type for the controlCaptionStyle function.
 * @function controlCaptionStyle - The main function to generate captions with the specified style.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ControlCaptionStyleInputSchema = z.object({
  mediaUri: z
    .string()
    .describe(
      "The media to caption, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  style: z
    .enum(['brief', 'detailed', 'formal', 'safe'])
    .describe('The desired style of the caption (brief, detailed, formal, safe).'),
});
export type ControlCaptionStyleInput = z.infer<typeof ControlCaptionStyleInputSchema>;

const ControlCaptionStyleOutputSchema = z.object({
  caption: z.string().describe('The generated caption for the media.'),
  confidenceScore: z.number().describe('The confidence score of the generated caption.'),
  attentionMapDataUri: z
    .string()
    .optional()
    .describe('A data URI containing the attention map visualization, if available.'),
});
export type ControlCaptionStyleOutput = z.infer<typeof ControlCaptionStyleOutputSchema>;

export async function controlCaptionStyle(input: ControlCaptionStyleInput): Promise<ControlCaptionStyleOutput> {
  return controlCaptionStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'controlCaptionStylePrompt',
  input: {schema: ControlCaptionStyleInputSchema},
  output: {schema: ControlCaptionStyleOutputSchema},
  prompt: `You are an AI caption generator. Generate a caption for the given media in the specified style.

Media: {{media url=mediaUri}}

Style: {{{style}}}

Instructions:
- brief: Provide a concise caption.
- detailed: Provide a verbose and descriptive caption.
- formal: Provide a professional and grammatically correct caption.
- safe: Provide a caption that is appropriate for all audiences.

Please generate a caption for the media. Also provide a confidence score between 0 and 1. For video files, you can optionally provide an attention map as a data URI. Return your answer as a JSON object.
`,
});

const controlCaptionStyleFlow = ai.defineFlow(
  {
    name: 'controlCaptionStyleFlow',
    inputSchema: ControlCaptionStyleInputSchema,
    outputSchema: ControlCaptionStyleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output || { caption: 'Could not generate a caption.', confidenceScore: 0 };
  }
);
