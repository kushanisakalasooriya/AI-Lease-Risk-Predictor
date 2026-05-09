import { Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AIExplanation({ text }: { text: string }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <CardTitle>AI Explanation</CardTitle>
            <CardDescription>
              Generated from the customer&apos;s data and triggered risk factors.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/90">
          {text || "No explanation available."}
        </p>
      </CardContent>
    </Card>
  );
}
