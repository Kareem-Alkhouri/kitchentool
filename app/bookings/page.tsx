"use client";

import { useRouter } from "next/navigation";
import ResourceSelection from "../components/ResourceSelection";
import type { Resource } from "../lib/types";

export default function BookingsPage() {
  const router = useRouter();

  const handleSelectResource = (resource: Resource) => {

    router.push(`/book?resource=${resource}`);
  };

  const handleBack = () => {
    router.push("/");
  };

  return (
    <ResourceSelection
      onSelectResource={handleSelectResource}
      onBack={handleBack}
    />
  );
}
