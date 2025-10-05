import type { GenerateCaptionFromImageOutput } from "@/ai/flows/generate-caption-from-image";
import type { GenerateCaptionFromVideoOutput } from "@/ai/flows/generate-caption-from-video";

export type CaptionStyle = "brief" | "detailed" | "formal" | "safe";

export type CaptionerOutput = (GenerateCaptionFromImageOutput | GenerateCaptionFromVideoOutput) & {
    mediaType: "image" | "video";
    fileName: string;
};
