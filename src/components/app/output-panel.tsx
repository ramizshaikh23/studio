"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import type { CaptionerOutput } from "@/lib/types";
import { Copy, Download, Eye, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type OutputPanelProps = {
  isGenerating: boolean;
  output: CaptionerOutput | null;
  filePreview: string | null;
};

export function OutputPanel({ isGenerating, output, filePreview }: OutputPanelProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    if (output?.caption) {
      navigator.clipboard.writeText(output.caption);
      toast({ title: "Copied to clipboard!" });
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const jsonString = JSON.stringify(output, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${output.fileName}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const attentionMap = (output as any)?.attentionMapDataUri;

  const renderContent = () => {
    if (isGenerating) {
      return <LoadingState />;
    }
    if (output) {
      return (
        <div className="space-y-6">
          <div>
            <LabelWithBadge label="Generated Caption" />
            <div className="relative">
              <Textarea
                readOnly
                value={output.caption}
                className="h-32 pr-12 text-base"
                aria-label="Generated Caption"
              />
              <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={handleCopy} aria-label="Copy caption">
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div>
            <LabelWithBadge label="Confidence Score" />
            <div className="flex items-center gap-4">
              <Progress value={output.confidenceScore * 100} className="h-3" aria-label={`Confidence score: ${(output.confidenceScore * 100).toFixed(1)}%`} />
              <span className="font-mono font-semibold text-lg text-primary">
                {(output.confidenceScore * 100).toFixed(1)}%
              </span>
            </div>
          </div>
          {attentionMap && filePreview && (
            <div>
              <LabelWithBadge label="Attention Map" />
              <div className="relative overflow-hidden border rounded-lg aspect-video">
                <Image
                  src={filePreview}
                  alt="Input media for attention map"
                  fill
                  className="object-cover"
                />
                <Image
                  src={attentionMap}
                  alt="Attention map overlay"
                  fill
                  className="object-cover opacity-60 mix-blend-screen"
                />
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="secondary" size="icon" className="absolute bottom-2 right-2" aria-label="View attention map details">
                        <Eye className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle className="font-headline">Attention Map Detail</DialogTitle>
                    </DialogHeader>
                    <div className="relative aspect-video">
                      <Image src={filePreview} alt="Input media" fill className="object-contain" />
                      <Image src={attentionMap} alt="Attention map overlay" fill className="object-contain opacity-60 mix-blend-screen" />
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          )}
          <Button className="w-full" onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download Results
          </Button>
        </div>
      );
    }
    return <InitialState />;
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">3. Output</CardTitle>
        <CardDescription>
          View the generated caption, confidence score, and more.
        </CardDescription>
      </CardHeader>
      <CardContent>{renderContent()}</CardContent>
    </Card>
  );
}

const LabelWithBadge = ({ label }: { label: string }) => (
    <div className="flex items-center gap-2 mb-2">
      <h3 className="font-semibold text-foreground">{label}</h3>
      <Badge variant="secondary" className="border-accent/50 text-accent">AI Generated</Badge>
    </div>
);

const InitialState = () => (
  <div className="flex flex-col items-center gap-4 p-12 text-center border-2 border-dashed rounded-lg text-muted-foreground">
    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted">
        <Sparkles className="w-8 h-8 text-muted-foreground/50"/>
    </div>
    <p className="font-semibold">Your generated caption will appear here</p>
    <p className="text-sm">Upload a file and click "Generate Caption" to start.</p>
  </div>
);

const LoadingState = () => (
  <div className="space-y-6">
    <div>
      <Skeleton className="h-6 w-48 mb-2" />
      <Skeleton className="w-full h-32" />
    </div>
    <div>
      <Skeleton className="h-6 w-40 mb-2" />
      <div className="flex items-center gap-4">
        <Skeleton className="w-full h-3" />
        <Skeleton className="w-16 h-8" />
      </div>
    </div>
    <div>
        <Skeleton className="h-6 w-32 mb-2" />
        <Skeleton className="w-full aspect-video" />
    </div>
    <Skeleton className="w-full h-10" />
  </div>
);
