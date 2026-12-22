"use client";

import { useState } from "react";
import { ModelPicker, type ModelGroup } from "@/components/ui/model-picker";
import { toast } from "@/components/ui/toast";

const GROUPS: ModelGroup[] = [
  {
    label: "Included",
    models: [
      { id: "quick", label: "Quick", note: "Short answers, straight away" },
      { id: "careful", label: "Careful", note: "Takes longer, for harder questions" },
    ],
  },
  { label: "Your own key", models: [{ id: "own", label: "Another provider", note: "Billed to your account", setup: "Add key" }] },
];

export default function ModelPickerDemo() {
  const [model, setModel] = useState("quick");
  return <ModelPicker groups={GROUPS} value={model} onValueChange={setModel} onSetup={() => toast("Open your key settings here.")} />;
}
