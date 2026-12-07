import type { Metadata } from "next";
import { Portfolio } from "@/components/Portfolio";

export const metadata: Metadata = { title: "Jishnu Mukherjee, Layout A (projects first)" };

export default function LayoutA() {
  return <Portfolio layout="a" />;
}
