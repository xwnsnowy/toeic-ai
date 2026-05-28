import { Brain } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export default function QuizPage() {
  return (
    <PlaceholderPage
      description="Take meaning, word, fill blank, and collocation quizzes without seeing answers before submit."
      icon={Brain}
      items={["Quiz prompt", "Four choices", "Server grading"]}
      title="Quiz"
    />
  );
}
