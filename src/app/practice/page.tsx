import { ClipboardList } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export default function PracticePage() {
  return (
    <PlaceholderPage
      description="Practice original TOEIC Part 5 incomplete sentence questions with Vietnamese explanations after submission."
      icon={ClipboardList}
      items={["Question card", "Answer submit", "Explanation result"]}
      title="Practice"
    />
  );
}
