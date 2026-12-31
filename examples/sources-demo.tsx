import { Sources } from "@/components/ui/sources";

export default function SourcesDemo() {
  return (
    <Sources
      sources={[
        { title: "Repotting ferns, step by step", url: "https://example.org/ferns" },
        { title: "How often do houseplants need new soil?", url: "https://www.example.com/soil" },
        { title: "Choosing a pot with good drainage", url: "https://garden.example.net/pots" },
      ]}
    />
  );
}
