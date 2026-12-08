"use client";

import { usePathname } from "next/navigation";

const titles = {
  "/dashboard": "Dashboard",
  "/research": "Research Workspace",
  "/research/results": "Search Results",
  "/settings": "Settings",
};

function resolveTitle(pathname) {
  if (titles[pathname]) return titles[pathname];
  if (pathname.startsWith("/report")) return "Research Report";
  return "";
}

export default function PageTitle() {
  const pathname = usePathname();
  return (
    <h1 className="text-lg font-medium text-primary">{resolveTitle(pathname)}</h1>
  );
}
