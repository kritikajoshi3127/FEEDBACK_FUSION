"use client";
import React from "react";
import EmployeeDashboard from "../_components/employee-dashboard";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function EmployeePage() {
  const [period, setPeriod] = React.useState("today");

  const kpis = {
    today: { productivity: 82, rejections: 3 },
    weekly: { productivity: 76, rejections: 14 },
    monthly: { productivity: 79, rejections: 61 },
  };

  const current =
    period === "today" ? kpis.today : period === "weekly" ? kpis.weekly : kpis.monthly;

  return (
    <div className="mt-24 space-y-6 px-4 md:px-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Employee Dashboard</h1>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-1">Productivity</h3>
            <p className="text-3xl font-bold text-green-600">{current.productivity}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-1">Rejections</h3>
            <p className="text-3xl font-bold text-red-600">{current.rejections}</p>
          </CardContent>
        </Card>
      </div>

      <EmployeeDashboard />
    </div>
  );
}


