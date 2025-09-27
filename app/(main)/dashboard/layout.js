import React from "react";

export default function DashboardLayout({ children }) {
  return (
    <div className="px-5">
      <div className="text-3xl font-bold mb-4">Dashboard</div>
      {children}
    </div>
  );
}
