import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TabsDemo() {
  return (
    <Tabs defaultValue="details" className="w-full max-w-[420px]">
      <TabsList>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="batches">Batches</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
      </TabsList>
      <TabsContent value="details" className="text-[13.5px] text-ink-2">
        Strip of 15 tablets, GST 5%.
      </TabsContent>
      <TabsContent value="batches" className="text-[13.5px] text-ink-2">
        2 batches in stock. The first one expires in 03/27.
      </TabsContent>
      <TabsContent value="history" className="text-[13.5px] text-ink-2">
        Last bought on 14 Dec 2026.
      </TabsContent>
    </Tabs>
  );
}
