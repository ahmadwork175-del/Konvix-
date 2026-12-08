import { Suspense } from "react";
import ReviewDocument from "@/components/page/review/ReviewDocument";

async function ReviewContent({ params }) {
  const { id } = await params;
  return <ReviewDocument id={id} />;
}

export default function ReviewPage({ params }) {
  return (
    <Suspense fallback={null}>
      <ReviewContent params={params} />
    </Suspense>
  );
}
