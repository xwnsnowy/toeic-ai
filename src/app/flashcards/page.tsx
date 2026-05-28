import { Layers } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export default function FlashcardsPage() {
  return (
    <PlaceholderPage
      description="Flip through vocabulary cards and update review status after each word."
      icon={Layers}
      items={["Front and back cards", "Review actions", "Progress updates"]}
      title="Flashcards"
    />
  );
}
