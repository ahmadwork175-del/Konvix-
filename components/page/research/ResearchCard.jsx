import Link from "next/link";

const statusBadge = {
  completed: { label: "Completed", className: "bg-green-100 text-green-700" },
  "in-progress": { label: "In Progress", className: "bg-yellow-100 text-yellow-700" },
};

export default function ResearchCard({ id, title, description, status, tags = [] }) {
  const badge = statusBadge[status];

  return (
    <Link
      href={`/report/${id}`}
      className="flex cursor-pointer items-start gap-3 rounded-md bg-secondary/10 p-4 transition-colors hover:bg-secondary/20"
    >
      <span className="w-1 shrink-0 self-stretch rounded-full bg-primary" />
      <div className="flex flex-1 flex-col gap-1">
        <h3 className="font-medium text-primary">{title}</h3>
        <p className="text-sm text-secondary">{description}</p>
        {tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {tags.map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className="rounded-md bg-secondary/20 px-2 py-0.5 text-xs font-medium text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      {badge && (
        <span
          className={`shrink-0 rounded-md px-2 py-1 text-xs font-medium ${badge.className}`}
        >
          {badge.label}
        </span>
      )}
    </Link>
  );
}
