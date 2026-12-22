"use client";

import { useState } from "react";
import { SearchInput } from "@/components/ui/search-input";

export default function SearchInputDemo() {
  const [query, setQuery] = useState("");
  return <SearchInput value={query} onChange={setQuery} label="Search medicines" placeholder="Name, salt or barcode" className="w-full" />;
}
