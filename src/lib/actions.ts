"use server";

import { generateCaptionFromImage } from "@/ai/flows/generate-caption-from-image";
import { generateCaptionFromVideo } from "@/ai/flows/generate-caption-from-video";
import type { CaptionerOutput, CaptionStyle } from "@/lib/types";

async function fileToDataURI(file: File) {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    return `data:${file.type};base64,${buffer.toString("base64")}`;
}

export async function generateCaption(
    formData: FormData
): Promise<{ data: CaptionerOutput | null; error: string | null }> {
    const file = formData.get("file") as File;
    const style = formData.get("style") as CaptionStyle;

    if (!file || file.size === 0) {
        return { data: null, error: "File is required." };
    }
    
    const mediaType = file.type.startsWith("image/") ? "image" : "video";

    try {
        const dataUri = await fileToDataURI(file);

        let result;
        if (mediaType === "image") {
            result = await generateCaptionFromImage({ photoDataUri: dataUri, style });
        } else {
            result = await generateCaptionFromVideo({ videoDataUri: dataUri, style });
        }
        
        const output = {
            ...result,
            mediaType,
            fileName: file.name,
        } as CaptionerOutput;

        return { data: output, error: null };
    } catch (e: any) {
        console.error(e);
        return { data: null, error: e.message || "An unknown error occurred during caption generation." };
    }
}
