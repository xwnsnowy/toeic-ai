import type { LucideIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

type PlaceholderPageProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  items: string[];
};

export function PlaceholderPage({
  title,
  description,
  icon: Icon,
  items
}: PlaceholderPageProps) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="inline-flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Icon aria-hidden="true" className="size-5" />
          </div>
          <h1 className="text-3xl font-semibold tracking-normal text-foreground">
            {title}
          </h1>
          <p className="max-w-2xl text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <Card key={item}>
            <CardHeader>
              <CardTitle className="text-base">{item}</CardTitle>
              <CardDescription>Planned for the MVP learning loop.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-2 rounded-full bg-muted">
                <div className="h-2 w-1/3 rounded-full bg-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
