"use client";

import { useEffect, useState } from "react";

/** Current year, filled in after hydration (Next.js won't prerender `new Date()`). */
export function Year() {
  const [year, setYear] = useState<number | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: read the clock only on the client
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span>{year ?? ""}</span>;
}
