"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ButtonLoading() {
  const [saving, setSaving] = useState(false);
  return (
    <Button
      loading={saving}
      onClick={() => {
        setSaving(true);
        setTimeout(() => setSaving(false), 1600);
      }}
    >
      {saving ? "Saving" : "Save changes"}
    </Button>
  );
}
