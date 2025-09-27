"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default function PeerDashboardPage() {
  return (
    <div className="mt-24 space-y-6 px-4 md:px-8">
      <h1 className="text-2xl font-bold">Manager/Peer Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-2">Give Feedback</h3>
            <p className="text-sm text-gray-600 mb-3">Send feedback to teammates swiftly.</p>
            <Link href="/dashboard/feedback" className="text-indigo-600 font-medium">Open form →</Link>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-2">Requests</h3>
            <ul className="text-sm list-disc ml-5 space-y-1">
              <li>Rahul requested feedback on sprint review</li>
              <li>Aisha requested feedback on presentation</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
            <div className="text-sm text-gray-600">Acknowledge requests, set due dates (mock).</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


