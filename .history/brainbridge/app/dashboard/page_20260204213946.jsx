"use client";

import WelcomeSection from "./components/WelcomeSection";
import StatsOverview from "./components/StatsOverview";
import MyProjectsSection from "./components/MyProjectSection";

export default function DashboardPage() {
  return (
    <main className="flex-1 overflow-auto p-8 space-y-8">
      <WelcomeSection />
      <StatsOverview />
      <MyProjectsSection />
    </main>
  );
}
