import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, ClipboardList } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const nextActions = [
  {
    href: "/vocabulary",
    icon: BookOpen,
    title: "Study vocabulary",
    description: "Review local TOEIC words with topics, difficulty, and examples."
  },
  {
    href: "/practice",
    icon: ClipboardList,
    title: "Practice Part 5",
    description: "Answer original incomplete sentence questions after seed data is ready."
  }
] as const;

export default function DashboardPage() {
  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4">
        <div className="inline-flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <BarChart3 aria-hidden="true" className="size-5" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-normal text-foreground">
            Dashboard
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            Track vocabulary progress, Part 5 accuracy, and mistakes as the MVP
            learning loop comes online.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {["Words learned", "Mastered", "Part 5 accuracy"].map((label) => (
          <Card key={label}>
            <CardHeader>
              <CardDescription>{label}</CardDescription>
              <CardTitle className="text-3xl">0</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {nextActions.map((action) => {
          const Icon = action.icon;

          return (
            <Card key={action.href}>
              <CardHeader>
                <div className="mb-2 inline-flex size-10 items-center justify-center rounded-md bg-accent text-accent-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <CardTitle className="text-xl">{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline">
                  <Link href={action.href}>
                    Open
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
