import { BarcodeSvg } from "@/components/ui/barcode";

export default function BarcodeDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-10">
      <figure className="w-[190px]">
        <BarcodeSvg code="8901234567894" className="h-16 w-full" />
        <figcaption className="mt-1.5 text-center font-mono text-[12px]">8901234567894</figcaption>
      </figure>
      <figure className="w-[190px]">
        <BarcodeSvg code="BATCH-A2291" className="h-16 w-full" />
        <figcaption className="mt-1.5 text-center font-mono text-[12px]">BATCH-A2291</figcaption>
      </figure>
    </div>
  );
}
