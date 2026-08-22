// src/app/page.tsx
import DashboardClient from "@/components/DashboardClient";

export default function Dashboard() {
  return (
    <main className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Your Applications</h1>
      </div>

      <DashboardClient />
    </main>
  );
}