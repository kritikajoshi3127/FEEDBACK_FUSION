"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function EmployeeDashboard() {
  const feedback = { positive: 8, neutral: 5, negative: 4 };
  const total = feedback.positive + feedback.neutral + feedback.negative;
  const improvements = [
    "Improve PR response time",
    "Reduce UI regression issues",
    "Proactive risk communication",
    "Mentor juniors twice a week",
  ];
  const aiSummary = {
    strengths: ["Reliable deliverables", "Clean code patterns", "Strong ownership"],
    improvements: ["More test coverage", "Faster PR reviews"],
    sentiment: "Positive",
  };

  function pieArcs(parts) {
    const entries = [
      { label: "Positive", value: parts.positive, color: "#16A34A" },
      { label: "Neutral", value: parts.neutral, color: "#F59E0B" },
      { label: "Negative", value: parts.negative, color: "#EF4444" },
    ];
    let start = -Math.PI / 2;
    return entries.map((e) => {
      const angle = (e.value / (total || 1)) * Math.PI * 2;
      const arc = { start, end: start + angle, color: e.color, label: e.label, value: e.value };
      start += angle;
      return arc;
    });
  }

  function arcPath(cx, cy, r, a1, a2) {
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = a2 - a1 > Math.PI ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  }

  const productivityWeekly = [72, 79, 83, 76, 81, 85, 80, 87, 84, 89, 86, 91, 88, 92];
  const rejectionsWeekly = [4, 5, 3, 6, 4, 2, 5, 3, 4, 2, 3, 1, 2, 1];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome back! 👋</h2>
        <p className="text-gray-600">Here's your performance overview and feedback insights.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="interactive-card border-l-4 border-l-green-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold mb-1 text-green-700 flex items-center gap-2">
                  Feedback Received
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">🤖 AI-Summarized</span>
                </h3>
                <p className="text-3xl font-bold text-green-600">{total}</p>
                <p className="text-gray-500 text-sm">Last 30 days</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">📈</span>
              </div>
            </div>
            <div className="mt-3 border-t pt-3">
              <div className="text-sm font-semibold mb-2 text-gray-700">Recent</div>
              <ul className="text-sm space-y-2">
                <li className="rounded bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 p-2 hover:shadow-sm transition-shadow"><span className="text-indigo-600 font-medium mr-2">Manager:</span> Great ownership on sprint blocking issue.</li>
                <li className="rounded bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 p-2 hover:shadow-sm transition-shadow"><span className="text-indigo-600 font-medium mr-2">Peer:</span> Helpful in code reviews; suggest faster PR cycles.</li>
                <li className="rounded bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 p-2 hover:shadow-sm transition-shadow"><span className="text-indigo-600 font-medium mr-2">Team Lead:</span> Presentation was clear and concise.</li>
              </ul>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">
              Positive Sentiment
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">📊 Live</span>
            </h3>
            <p className="text-3xl font-bold text-green-600">{Math.round((feedback.positive / (total || 1)) * 100)}%</p>
            <p className="text-gray-500 text-sm">AI summarized</p>
            <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="text-sm font-medium text-green-800 mb-2">Sentiment Breakdown:</div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-green-700">Positive Sentiment:</span>
                  <span className="font-semibold text-green-800">47.1% (below 60% threshold)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Neutral Sentiment:</span>
                  <span className="font-semibold text-gray-700">29.4%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-600">Negative Sentiment:</span>
                  <span className="font-semibold text-red-700">23.5%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-1">Action Items</h3>
            <ul className="text-sm list-disc ml-5 space-y-1">
              {improvements.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Launch moved to HR/Admin dashboard */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-2">Your Feedback</h3>
            <p className="text-sm text-gray-600 mb-2">Write notes to yourself about improvements.</p>
            <textarea className="w-full h-36 rounded-md border border-indigo-200 p-2 text-sm" placeholder="Today I will focus on..." />
            <div className="mt-3 text-xs text-gray-500">Tip: Keep feedback objective and actionable.</div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              AI Summary (Demo)
              <span className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-2 py-1 rounded-full">🤖 Powered by AI</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="rounded border p-3 bg-green-50">
                <div className="font-semibold mb-1">Strengths</div>
                <ul className="list-disc ml-5 space-y-1">
                  {aiSummary.strengths.map((s) => (<li key={s}>{s}</li>))}
                </ul>
              </div>
              <div className="rounded border p-3 bg-amber-50">
                <div className="font-semibold mb-1">Areas to Improve</div>
                <ul className="list-disc ml-5 space-y-1">
                  {aiSummary.improvements.map((s) => (<li key={s}>{s}</li>))}
                </ul>
              </div>
              <div className="rounded border p-3">
                <div className="font-semibold mb-1">Sentiment</div>
                <div className="text-green-600 font-bold">{aiSummary.sentiment}</div>
                <div className="text-xs text-gray-500 mt-2">Generated from recent feedback (mock)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              Productivity & Rejections (Last 14 days)
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">📊 Live Data</span>
            </h3>
            <svg viewBox="0 0 800 300" className="w-full">
              {(() => {
                const padding = 50;
                const h = 200;
                const w = 800 - padding * 2;
                const xStep = w / productivityWeekly.length;
                const maxProd = 100;
                const maxRej = Math.max(...rejectionsWeekly);
                return (
                  <g>
                    {/* Grid lines */}
                    {[0, 20, 40, 60, 80, 100].map(y => (
                      <line key={y} x1={padding} y1={padding + h - (y / maxProd) * h} x2={padding + w} y2={padding + h - (y / maxProd) * h} stroke="#f3f4f6" strokeWidth="1" />
                    ))}
                    {/* Axes */}
                    <line x1={padding} y1={padding + h} x2={padding + w} y2={padding + h} stroke="#6b7280" strokeWidth="2" />
                    <line x1={padding} y1={padding} x2={padding} y2={padding + h} stroke="#6b7280" strokeWidth="2" />
                    
                    {/* Productivity bars */}
                    {productivityWeekly.map((p, i) => {
                      const x = padding + i * xStep + 5;
                      const barH = (p / maxProd) * h;
                      return <rect key={`p${i}`} x={x} y={padding + h - barH} width={12} height={barH} fill="#10B981" rx={2} />;
                    })}
                    
                    {/* Rejection bars */}
                    {rejectionsWeekly.map((r, i) => {
                      const x = padding + i * xStep + 20;
                      const barH = (r / (maxRej || 1)) * h;
                      return <rect key={`r${i}`} x={x} y={padding + h - barH} width={12} height={barH} fill="#EF4444" rx={2} />;
                    })}
                    
                    {/* Day labels */}
                    {productivityWeekly.map((_, i) => (
                      <text key={`t${i}`} x={padding + i * xStep + 20} y={padding + h + 20} textAnchor="middle" fontSize="10" fill="#6b7280">D{i + 1}</text>
                    ))}
                    
                    {/* Y-axis labels */}
                    {[0, 20, 40, 60, 80, 100].map(y => (
                      <text key={`y${y}`} x={padding - 10} y={padding + h - (y / maxProd) * h + 4} textAnchor="end" fontSize="10" fill="#6b7280">{y}</text>
                    ))}
                    
                    {/* Legend */}
                    <g transform={`translate(${padding + w - 150}, ${padding + 20})`}>
                      <rect x="0" y="0" width="15" height="15" fill="#10B981" rx="2" />
                      <text x="20" y="12" fontSize="12" fill="#10B981">Productivity</text>
                      <rect x="0" y="20" width="15" height="15" fill="#EF4444" rx="2" />
                      <text x="20" y="32" fontSize="12" fill="#EF4444">Rejections</text>
                    </g>
                  </g>
                );
              })()}
            </svg>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


