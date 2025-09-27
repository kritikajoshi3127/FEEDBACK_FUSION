"use client";
import dynamic from "next/dynamic";

const ManagerDashboard = dynamic(() => import("../_components/manager-dashboard"), {
  ssr: false,
  loading: () => <div className="text-gray-600">Loading manager charts...</div>,
});

export default function ManagerPage() {
  return (
    <div className="mt-24 space-y-6 px-4 md:px-8">
      <h1 className="text-2xl font-bold">HR/Admin Dashboard</h1>
      <ManagerDashboard />
    </div>
  );
}


