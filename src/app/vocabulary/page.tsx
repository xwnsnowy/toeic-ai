import { BookOpen } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export default function VocabularyPage() {
  return (
    <PlaceholderPage
      description="Browse TOEIC vocabulary from local seed data with filters for topic, difficulty, part of speech, and learning status."
      icon={BookOpen}
      items={["Topic filters", "Vocabulary cards", "Progress actions"]}
      title="Vocabulary"
    />
  );
}
