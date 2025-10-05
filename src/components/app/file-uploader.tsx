"use client";

import React, { useCallback, useRef, useState } from "react";
import { UploadCloud, File as FileIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type FileUploaderProps = {
  onFileChange: (file: File | null) => void;
  mediaType: "image" | "video";
  selectedFile: File | null;
};

export function FileUploader({ onFileChange, mediaType, selectedFile }: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      onFileChange(event.target.files[0]);
    }
  };

  const handleButtonClick = () => {
    inputRef.current?.click();
  };
  
  const handleClearFile = () => {
    onFileChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
      setIsDragActive(false);
      if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
        onFileChange(event.dataTransfer.files[0]);
        event.dataTransfer.clearData();
      }
    },
    [onFileChange]
  );
  
  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragActive(true);
  };
  
  const onDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragActive(false);
  };

  return (
    <div
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      className={cn(
        "border-2 border-dashed border-muted-foreground/30 rounded-lg p-8 text-center transition-colors",
        isDragActive && "border-primary bg-primary/10"
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={mediaType === "image" ? "image/*" : "video/*"}
        onChange={handleFileChange}
        className="hidden"
      />
      {selectedFile ? (
        <div className="flex flex-col items-center gap-4">
            <FileIcon className="w-12 h-12 text-primary" />
            <p className="font-semibold text-foreground max-w-full truncate">{selectedFile.name}</p>
            <div className="flex gap-2">
                <Button onClick={handleButtonClick}>Change {mediaType}</Button>
                <Button variant="ghost" onClick={handleClearFile}>Clear</Button>
            </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 text-muted-foreground cursor-pointer" onClick={handleButtonClick}>
          <UploadCloud className="w-10 h-10" />
          <p className="font-semibold">
            Drag & drop a {mediaType} or
          </p>
          <Button variant="outline" asChild>
            <span>Select File</span>
          </Button>
          <p className="text-xs mt-2">
              {mediaType === "image"
                ? "PNG, JPG, WEBP, GIF..."
                : "MP4, WEBM, MOV..."}
            </p>
        </div>
      )}
    </div>
  );
}
