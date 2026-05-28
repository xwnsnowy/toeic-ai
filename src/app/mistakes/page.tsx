import { NotebookTabs } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export default function MistakesPage() {
  return (
    <PlaceholderPage
      description="Review wrong vocabulary quiz answers and TOEIC practice mistakes once attempts are saved."
      icon={NotebookTabs}
      items={["Mistake filters", "Review status", "Recent errors"]}
      title="Mistakes"
    />
  );
}
