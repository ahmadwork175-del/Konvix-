import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import ActiveMarker from "@/components/shared/ActiveMarker";

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/research", label: "Research Workspace" },
  { href: "/research/results", label: "Search Results" },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-80 flex-col gap-8 bg-secondary p-4">
      <Image className="w-40" src="/logo.png" alt="Konvix logo" width={150} height={150} />
      <nav className="flex flex-col gap-2">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-md px-3 py-2 hover:bg-primary/10 has-[[data-active]]:bg-primary has-[[data-active]]:text-white has-[[data-active]]:hover:bg-primary"
          >
            {link.label}
            <Suspense fallback={null}>
              <ActiveMarker href={link.href} />
            </Suspense>
          </Link>
        ))}
      </nav>
      <Link
        href="/settings"
        className="mt-auto rounded-md px-3 py-2 hover:bg-primary/10 has-[[data-active]]:bg-primary has-[[data-active]]:text-white has-[[data-active]]:hover:bg-primary"
      >
        Settings
        <Suspense fallback={null}>
          <ActiveMarker href="/settings" />
        </Suspense>
      </Link>
    </aside>
  );
}
