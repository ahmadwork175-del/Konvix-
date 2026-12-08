"use client";

import { usePathname } from "next/navigation";
import Button from "@/components/common/Button";

export default function ReviewButton() {
  const pathname = usePathname();
  if (!pathname.startsWith("/report/")) return null;

  const id = pathname.split("/")[2];

  return (
    <Button
      href={`/review/${id}`}
      variant="secondary"
      target="_blank"
      rel="noopener noreferrer"
    >
      Review
    </Button>
  );
}
