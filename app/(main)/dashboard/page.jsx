import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

async function DashboardPage() {
  return (
    <div className="mt-24 space-y-8 px-4 md:px-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent mb-2">Dashboard</h1>
        <p className="text-gray-600">Choose your role to get started</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/dashboard/manager" className="group">
          <Card className="cursor-pointer overflow-hidden transition-all duration-300 group-hover:shadow-2xl group-hover:scale-105 border-2 border-transparent group-hover:border-indigo-200">
            <div className="h-2 bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500" />
            <CardContent className="pt-6">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full bg-indigo-500 group-hover:scale-125 transition-transform" />
                Manager Dashboard
              </h3>
              <p className="text-gray-600">View company receivables, team productivity, errors, and rankings.</p>
              <div className="mt-3 flex items-center text-sm text-indigo-600 group-hover:text-indigo-700">
                <span className="mr-1">→</span>
                <span className="group-hover:translate-x-1 transition-transform">Explore analytics</span>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/employee" className="group">
          <Card className="cursor-pointer overflow-hidden transition-all duration-300 group-hover:shadow-2xl group-hover:scale-105 border-2 border-transparent group-hover:border-emerald-200">
            <div className="h-2 bg-gradient-to-r from-emerald-500 via-lime-500 to-amber-500" />
            <CardContent className="pt-6">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full bg-emerald-500 group-hover:scale-125 transition-transform" />
                Employee Dashboard
              </h3>
              <p className="text-gray-600">See your productivity and rejections by day/week/month.</p>
              <div className="mt-3 flex items-center text-sm text-emerald-600 group-hover:text-emerald-700">
                <span className="mr-1">→</span>
                <span className="group-hover:translate-x-1 transition-transform">View your progress</span>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/feedback" className="group">
          <Card className="cursor-pointer overflow-hidden transition-all duration-300 group-hover:shadow-2xl group-hover:scale-105 border-2 border-transparent group-hover:border-pink-200">
            <div className="h-2 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500" />
            <CardContent className="pt-6">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full bg-pink-500 group-hover:scale-125 transition-transform" />
                Give Feedback
              </h3>
              <p className="text-gray-600">Submit feedback to Associate, Team Lead, Manager, Over-work/Harassment.</p>
              <div className="mt-3 flex items-center text-sm text-pink-600 group-hover:text-pink-700">
                <span className="mr-1">→</span>
                <span className="group-hover:translate-x-1 transition-transform">Share your thoughts</span>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/admin" className="group">
          <Card className="cursor-pointer overflow-hidden transition-all duration-300 group-hover:shadow-2xl group-hover:scale-105 border-2 border-transparent group-hover:border-purple-200">
            <div className="h-2 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500" />
            <CardContent className="pt-6">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full bg-purple-500 group-hover:scale-125 transition-transform" />
                Admin Panel
              </h3>
              <p className="text-gray-600">View recent feedback submissions and manage the platform.</p>
              <div className="mt-3 flex items-center text-sm text-purple-600 group-hover:text-purple-700">
                <span className="mr-1">→</span>
                <span className="group-hover:translate-x-1 transition-transform">Monitor activity</span>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/roles" className="group">
          <Card className="cursor-pointer overflow-hidden transition-all duration-300 group-hover:shadow-2xl group-hover:scale-105 border-2 border-transparent group-hover:border-cyan-200">
            <div className="h-2 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600" />
            <CardContent className="pt-6">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full bg-cyan-500 group-hover:scale-125 transition-transform" />
                Choose Role
              </h3>
              <p className="text-gray-600">HR/Admin, Employee, Manager/Peer dashboards.</p>
              <div className="mt-3 flex items-center text-sm text-cyan-600 group-hover:text-cyan-700">
                <span className="mr-1">→</span>
                <span className="group-hover:translate-x-1 transition-transform">Select role</span>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}

export default DashboardPage;
