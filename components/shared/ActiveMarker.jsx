"use client";

import { usePathname } from "next/navigation";

export default function ActiveMarker({ href }) {
  const pathname = usePathname();
  return pathname === href ? <span data-active hidden /> : null;
}
