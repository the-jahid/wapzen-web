import type { ReactNode } from "react";
import { PublicShell } from "@/components/landing/PublicShell";

// Dutch (Netherlands and Flanders): the blog only. Register each post in lib/blogPosts.ts with locale "nl".
export default function Layout({ children }: { children: ReactNode }) {
  return <PublicShell locale="nl">{children}</PublicShell>;
}
