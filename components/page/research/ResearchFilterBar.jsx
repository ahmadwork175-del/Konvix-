"use client";

import { useDispatch, useSelector } from "react-redux";
import { setSearch, setStatus, setTagFilter } from "@/store/researchSlice";
import { getUniqueTags } from "@/lib/tags";

const statusOptions = [
  { value: "all", label: "All" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

const selectClass =
  "rounded-md border border-secondary/40 px-3 py-2 text-sm outline-none focus:border-primary";

export default function ResearchFilterBar() {
  const dispatch = useDispatch();
  const search = useSelector((state) => state.research.search);
  const status = useSelector((state) => state.research.status);
  const tag = useSelector((state) => state.research.tag);
  const items = useSelector((state) => state.research.items);

  const tagOptions = getUniqueTags(items);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
        placeholder="Search research..."
        className="flex-1 rounded-md border border-secondary/40 px-3 py-2 text-sm outline-none focus:border-primary"
      />
      <select
        value={status}
        onChange={(e) => dispatch(setStatus(e.target.value))}
        className={selectClass}
      >
        {statusOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <select
        value={tag}
        onChange={(e) => dispatch(setTagFilter(e.target.value))}
        className={selectClass}
      >
        <option value="all">All tags</option>
        {tagOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
