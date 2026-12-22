import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div>
        <h1 className="text-[26px] font-semibold">That page isn’t here.</h1>
        <p className="mt-2 text-ink-3">It may have moved.</p>
        <Link href="/docs/components" className="mt-5 inline-block font-medium underline underline-offset-4">
          See all components
        </Link>
      </div>
    </main>
  );
}
