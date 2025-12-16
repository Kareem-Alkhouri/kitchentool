"use client";

import ResourceSelection from "../components/ResourceSelection";

export default function Home() {
  return (
    <ResourceSelection
      onSelectResource={(r) => console.log("Selected:", r)}
      onBack={() => console.log("Back")}
    />
  );
}
