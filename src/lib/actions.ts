'use server';

import {controlCaptionStyle} from '@/ai/flows/control-caption-style';
import type {CaptionerOutput, CaptionStyle} from '@/lib/types';

async function fileToDataURI(file: File) {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
}

export async function generateCaption(
  formData: FormData
): Promise<{data: CaptionerOutput | null; error: string | null}> {
  const file = formData.get('file') as File;
  const style = formData.get('style') as CaptionStyle;

  if (!file || file.size === 0) {
    return {data: null, error: 'File is required.'};
  }

  const mediaType = file.type.startsWith('image/') ? 'image' : 'video';

  try {
    const dataUri = await fileToDataURI(file);

    const result = await controlCaptionStyle({mediaUri: dataUri, style});

    // Provide default values if the model returns unexpected output
    const caption = result?.caption || 'Could not generate a caption for this media.';
    const confidenceScore = result?.confidenceScore ?? 0;

    const output: CaptionerOutput = {
      caption,
      confidenceScore,
      mediaType,
      fileName: file.name,
      attentionMapDataUri: result?.attentionMapDataUri,
    };

    return {data: output, error: null};
  } catch (e: any) {
    console.error('Error in generateCaption:', e);
    return {
      data: null,
      error: e.message || 'An unknown error occurred during caption generation.',
    };
  }
}
