'use client';

import { useEffect, useState, useTransition } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/app/header';
import { InputPanel } from '@/components/app/input-panel';
import { OutputPanel } from '@/components/app/output-panel';
import { generateCaption } from '@/lib/actions';
import type { CaptionerOutput, CaptionStyle } from '@/lib/types';

export default function Home() {
  const { toast } = useToast();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<CaptionStyle>('brief');
  const [isPending, startTransition] = useTransition();
  const [output, setOutput] = useState<CaptionerOutput | null>(null);

  useEffect(() => {
    if (!selectedFile) {
      setFilePreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setFilePreview(objectUrl);
    setOutput(null); // Clear previous output on new file
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  const handleFileChange = (file: File | null) => {
    setSelectedFile(file);
  };

  const handleSubmit = () => {
    if (!selectedFile) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please upload an image or video first.',
      });
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('style', selectedStyle);

    startTransition(async () => {
      const { data, error } = await generateCaption(formData);
      if (error) {
        toast({
          variant: 'destructive',
          title: 'Generation Failed',
          description: error,
        });
        setOutput(null);
      }
      if (data) {
        setOutput(data);
        toast({
          title: 'Success!',
          description: 'Your caption has been generated.',
        });
      }
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto py-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
            <InputPanel
              onFileChange={handleFileChange}
              selectedFile={selectedFile}
              filePreview={filePreview}
              onStyleChange={setSelectedStyle}
              selectedStyle={selectedStyle}
              isGenerating={isPending}
              onSubmit={handleSubmit}
            />
            <OutputPanel
              isGenerating={isPending}
              output={output}
              filePreview={filePreview}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
