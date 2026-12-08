import ResearchActions from "@/components/page/research/ResearchActions";
import ResearchFilterBar from "@/components/page/research/ResearchFilterBar";
import ResearchList from "@/components/page/research/ResearchList";

export default function ResearchWorkspacePage() {
  return (
    <div className="flex flex-col gap-6">
      <ResearchActions />
      <div className="flex flex-col gap-4">
        <ResearchFilterBar />
        <ResearchList />
      </div>
    </div>
  );
}
