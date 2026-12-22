"use client";

import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";

export default function PaginationDemo() {
  const [page, setPage] = useState(0);
  return (
    <div className="w-full">
      <Pagination page={page} size={50} totalItems={312} totalPages={7} onPageChange={setPage} />
    </div>
  );
}
