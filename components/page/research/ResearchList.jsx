"use client";

import { useSelector } from "react-redux";
import { selectFilteredResearch } from "@/store/researchSlice";
import ResearchCard from "@/components/page/research/ResearchCard";

export default function ResearchList() {
  const items = useSelector(selectFilteredResearch);

  if (items.length === 0) {
    return <p className="text-sm text-secondary">No research found.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <ResearchCard
          key={item.id}
          id={item.id}
          title={item.title}
          description={item.description}
          status={item.status}
          tags={item.tags}
        />
      ))}
    </div>
  );
}
