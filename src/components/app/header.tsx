import { Clapperboard } from "lucide-react";

export function Header() {
  return (
    <header className="p-4 border-b bg-card">
      <div className="container mx-auto flex items-center gap-3">
        <div className="bg-primary text-primary-foreground p-2 rounded-lg">
          <Clapperboard className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold font-headline tracking-tight">ContextAware Captioner</h1>
      </div>
    </header>
  );
}
