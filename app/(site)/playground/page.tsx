import type { Metadata } from "next";
import { Suspense } from "react";
import { Playground } from "@/components/playground/playground";
import { samples } from "@/lib/samples";

export const metadata: Metadata = { title: "Playground", description: "Change any example and see it straight away.", alternates: { canonical: "/playground" } };

export default function Page() {
  return (
    <main>
      <Suspense>
        <Playground samples={samples} />
      </Suspense>
    </main>
  );
}
