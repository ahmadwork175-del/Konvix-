"use client"
import { Suspense } from "react";
import PageTitle from "@/components/shared/PageTitle";
import ReviewButton from "@/components/shared/ReviewButton";
import Button from "@/components/common/Button";
import { useRouter } from "next/navigation";


export default function Header() {
  const router = useRouter();
  return (
    <header className="flex items-center justify-between border-b border-secondary/30 px-6 py-4">
      <Suspense fallback={null}>
        <PageTitle />
      </Suspense>
      <div className="flex items-center gap-4">
        <Suspense fallback={null}>
          <ReviewButton />
        </Suspense>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary/30 text-primary">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </span>
        <Button onClick={() => router.push("/")}>Logout</Button>
      </div>
    </header>
  );
}
