"use client";
import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function RoleSelectPage() {
  const roles = [
    { key: "hr", title: "HR/Admin", href: "/dashboard/manager", gradient: "from-indigo-500 to-cyan-500" },
    { key: "employee", title: "Employee", href: "/dashboard/employee", gradient: "from-emerald-500 to-lime-500" },
    { key: "peer", title: "Manager/Peer", href: "/dashboard/peer", gradient: "from-fuchsia-500 to-violet-500" },
  ];

  return (
    <div className="mt-24 px-4 md:px-8">
      <h1 className="text-3xl font-bold mb-6">Choose your role</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map((r) => (
          <Link key={r.key} href={r.href} className="group">
            <Card className="cursor-pointer overflow-hidden transition-all group-hover:shadow-xl">
              <div className={`h-2 bg-gradient-to-r ${r.gradient}`} />
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-2">{r.title}</h3>
                <p className="text-gray-600">Go to the {r.title} dashboard</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}


