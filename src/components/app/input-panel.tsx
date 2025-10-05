"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileUploader } from "./file-uploader";
import { StyleSelector } from "./style-selector";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import type { CaptionStyle } from "@/lib/types";

type InputPanelProps = {
  onFileChange: (file: File | null) => void;
  selectedFile: File | null;
  filePreview: string | null;
  onStyleChange: (style: CaptionStyle) => void;
  selectedStyle: CaptionStyle;
  isGenerating: boolean;
  onSubmit: () => void;
};

export function InputPanel({
  onFileChange,
  selectedFile,
  filePreview,
  onStyleChange,
  selectedStyle,
  isGenerating,
  onSubmit,
}: InputPanelProps) {
  const [mediaType, setMediaType] = useState<"image" | "video">("image");

  const handleTabChange = (value: string) => {
    onFileChange(null);
    setMediaType(value as "image" | "video");
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline">1. Input Media</CardTitle>
        <CardDescription>Upload an image or video to generate a caption for.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs value={mediaType} onValueChange={handleTabChange}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="image">Image</TabsTrigger>
            <TabsTrigger value="video">Video</TabsTrigger>
          </TabsList>
          <TabsContent value="image" className="mt-4">
            <FileUploader onFileChange={onFileChange} mediaType="image" selectedFile={selectedFile} />
          </TabsContent>
          <TabsContent value="video" className="mt-4">
            <FileUploader onFileChange={onFileChange} mediaType="video" selectedFile={selectedFile} />
          </TabsContent>
        </Tabs>

        {filePreview && (
          <div>
            <h3 className="mb-2 font-semibold">Preview</h3>
            {mediaType === "image" ? (
              <Image
                src={filePreview}
                alt="Uploaded preview"
                width={500}
                height={300}
                className="w-full rounded-lg object-cover aspect-video"
              />
            ) : (
              <video src={filePreview} controls className="w-full rounded-lg aspect-video" />
            )}
          </div>
        )}

        <div>
          <h3 className="font-headline text-lg font-semibold mb-2">2. Select Style</h3>
          <StyleSelector selectedStyle={selectedStyle} onStyleChange={onStyleChange} />
        </div>

        <Button
          onClick={onSubmit}
          size="lg"
          className="w-full font-bold"
          disabled={!selectedFile || isGenerating}
        >
          {isGenerating ? (
            <><svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Generating...</>
          ) : (
            <><Sparkles className="mr-2 h-5 w-5" />Generate Caption</>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
