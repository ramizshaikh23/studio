"use client";

import { FileText, Search, MessageSquare, Shield } from "lucide-react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { CaptionStyle } from "@/lib/types";

const styles: { value: CaptionStyle; label: string; icon: React.ReactNode }[] = [
  { value: "brief", label: "Brief", icon: <MessageSquare className="w-5 h-5" /> },
  { value: "detailed", label: "Detailed", icon: <Search className="w-5 h-5" /> },
  { value: "formal", label: "Formal", icon: <FileText className="w-5 h-5" /> },
  { value: "safe", label: "Safe", icon: <Shield className="w-5 h-5" /> },
];

type StyleSelectorProps = {
  selectedStyle: CaptionStyle;
  onStyleChange: (style: CaptionStyle) => void;
};

export function StyleSelector({ selectedStyle, onStyleChange }: StyleSelectorProps) {
  return (
    <RadioGroup
      value={selectedStyle}
      onValueChange={(value) => onStyleChange(value as CaptionStyle)}
      className="grid grid-cols-2 gap-4"
    >
      {styles.map((style) => (
        <div key={style.value}>
          <RadioGroupItem value={style.value} id={`style-${style.value}`} className="sr-only" />
          <Label
            htmlFor={`style-${style.value}`}
            className="cursor-pointer"
          >
            <Card
              className={cn(
                "transition-all hover:border-primary/50",
                selectedStyle === style.value && "border-primary ring-2 ring-primary/80"
              )}
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div className={cn("p-2 rounded-md bg-muted text-muted-foreground", selectedStyle === style.value && "bg-primary text-primary-foreground")}>
                  {style.icon}
                </div>
                <span className="font-semibold">{style.label}</span>
              </CardContent>
            </Card>
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}
