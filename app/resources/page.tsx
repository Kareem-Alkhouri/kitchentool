"use client";

import { useRouter } from "next/navigation";
import ResourceSelection from "../components/ResourceSelection";
import type { Resource } from "../lib/types";

export default function ResourcesPage() {
  const router = useRouter();

  return (
    <ResourceSelection
      onSelectResource={(r: Resource) => router.push(`/book?resource=${r}`)}
      onBack={() => router.push("/")}
    />
  );
}
