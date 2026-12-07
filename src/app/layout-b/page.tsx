import type { Metadata } from "next";
import { Portfolio } from "@/components/Portfolio";

export const metadata: Metadata = { title: "Jishnu Mukherjee, Layout B (About first)" };

export default function LayoutB() {
  return <Portfolio layout="b" />;
}
