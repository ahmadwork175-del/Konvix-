import { Suspense } from "react";
import ReportEditor from "@/components/page/report/ReportEditor";

async function ReportContent({ params }) {
  const { id } = await params;
  return <ReportEditor id={id} />;
}

export default async function ResearchReportPage({ params }) {
  return (
    <Suspense
      fallback={<p className="text-sm text-secondary">Loading report...</p>}
    >
      <ReportContent params={params} />
    </Suspense>
  );
}
