"use client";
import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

const pendingPaymentsData = [
  { company: "Accenture", pending: 42000 },
  { company: "Cognizant", pending: 26000 },
  { company: "KPMG", pending: 38000 },
  { company: "Infosys", pending: 19000 },
  { company: "PwC", pending: 31000 },
];

const productivityData = [
  { name: "Week 1", productivity: 72, errors: 12 },
  { name: "Week 2", productivity: 78, errors: 9 },
  { name: "Week 3", productivity: 81, errors: 7 },
  { name: "Week 4", productivity: 76, errors: 11 },
  { name: "Week 5", productivity: 84, errors: 6 },
  { name: "Week 6", productivity: 79, errors: 8 },
  { name: "Week 7", productivity: 87, errors: 4 },
  { name: "Week 8", productivity: 82, errors: 7 },
];

const teamRanking = [
  { name: "Kritika", productivity: 88, errors: 3 },
  { name: "Harjot", productivity: 82, errors: 5 },
  { name: "Komal", productivity: 79, errors: 6 },
  { name: "Harman", productivity: 76, errors: 8 },
  { name: "Ruchika", productivity: 74, errors: 9 },
  { name: "Himanti", productivity: 71, errors: 11 },
  { name: "Khushi", productivity: 68, errors: 12 },
  { name: "Tishpreet", productivity: 65, errors: 14 },
  { name: "Jasmine", productivity: 62, errors: 16 },
  { name: "Ashish", productivity: 42, errors: 17 },
];

export default function ManagerDashboard() {
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [candidateCount, setCandidateCount] = useState(0);
  
  const starEmployee = teamRanking.reduce((best, cur) => (cur.productivity - cur.errors > (best.productivity - best.errors) ? cur : best));
  const leastEmployee = teamRanking.reduce((worst, cur) => (cur.productivity - cur.errors < (worst.productivity - worst.errors) ? cur : worst));
  
  const employeeNames = ["Harjot", "Kritika", "Ashish", "Komal", "Harman", "Ruchika", "Himanti", "Khushi", "Tishpreet", "Jasmine"];
  
  const toggleCandidate = (name) => {
    setSelectedCandidates(prev => {
      if (prev.includes(name)) {
        return prev.filter(n => n !== name);
      } else {
        return [...prev, name];
      }
    });
  };
  
  const selectAllCandidates = () => {
    setSelectedCandidates(employeeNames);
  };
  
  useEffect(() => {
    setCandidateCount(selectedCandidates.length);
  }, [selectedCandidates]);

  const maxPending = Math.max(...pendingPaymentsData.map((d) => d.pending));
  const totalPending = pendingPaymentsData.reduce((s, d) => s + d.pending, 0);
  const pieColors = ["#6366F1", "#06B6D4", "#22C55E", "#F59E0B", "#EF4444"]; 

  function getPieArcs(data) {
    const arcs = [];
    let startAngle = -Math.PI / 2; // start at top
    data.forEach((d, i) => {
      const frac = d.pending / totalPending;
      const angle = frac * Math.PI * 2;
      const endAngle = startAngle + angle;
      arcs.push({ startAngle, endAngle, color: pieColors[i % pieColors.length], label: d.company, value: d.pending });
      startAngle = endAngle;
    });
    return arcs;
  }

  function arcPath(cx, cy, r, start, end) {
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const largeArc = end - start > Math.PI ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  }
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">HR/Admin Dashboard 🎯</h2>
        <p className="text-gray-600">Manage feedback cycles, track participation, and monitor team performance.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Pending Payments by Company</h3>
            <div className="space-y-3">
              {pendingPaymentsData.map((d) => {
                const width = Math.max(10, Math.round((d.pending / maxPending) * 100));
                return (
                  <div key={d.company}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{d.company}</span>
                      <span className="font-medium">₹{d.pending.toLocaleString()}</span>
                    </div>
                    <div className="h-3 w-full bg-gray-100 rounded">
                      <div className="h-3 rounded bg-indigo-500" style={{ width: `${width}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Pending Distribution (Pie)</h3>
            <div className="flex items-center gap-6">
              <svg width="180" height="180" viewBox="0 0 180 180">
                {getPieArcs(pendingPaymentsData).map((arc, idx) => (
                  <path key={idx} d={arcPath(90, 90, 80, arc.startAngle, arc.endAngle)} fill={arc.color} />
                ))}
              </svg>
              <div className="space-y-2 text-sm">
                {pendingPaymentsData.map((d, i) => (
                  <div key={d.company} className="flex items-center gap-2">
                    <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: pieColors[i % pieColors.length] }} />
                    <span className="font-medium">{d.company}</span>
                    <span className="text-gray-500">₹{d.pending.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-1">Team Productivity vs Errors</h3>
            <p className="text-xs text-gray-500 mb-3">Launch cycles and track participation</p>
            <svg viewBox="0 0 400 220" className="w-full">
              <defs>
                <linearGradient id="gradProd" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              {(() => {
                const padding = 40;
                const w = 400 - padding * 2;
                const h = 160;
                const xStep = w / (productivityData.length - 1);
                const maxErr = Math.max(...productivityData.map(p => p.errors));
                const prodPoints = productivityData.map((p, i) => ({ x: padding + i * xStep, y: padding + (100 - p.productivity) * (h / 100) }));
                const errPoints = productivityData.map((p, i) => ({ x: padding + i * xStep, y: padding + (1 - (p.errors / (maxErr || 1))) * h }));
                const prodPath = prodPoints.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ');
                const errPath = errPoints.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ');
                return (
                  <g>
                    <line x1={padding} y1={padding + h} x2={padding + w} y2={padding + h} stroke="#e5e7eb" />
                    <line x1={padding} y1={padding} x2={padding} y2={padding + h} stroke="#e5e7eb" />
                    <path d={prodPath} stroke="#16A34A" fill="none" strokeWidth="3" />
                    <path d={errPath} stroke="#EF4444" fill="none" strokeWidth="3" />
                    {prodPoints.map((pt, i) => (
                      <circle key={`p${i}`} cx={pt.x} cy={pt.y} r="3" fill="#16A34A" />
                    ))}
                    {errPoints.map((pt, i) => (
                      <circle key={`e${i}`} cx={pt.x} cy={pt.y} r="3" fill="#EF4444" />
                    ))}
                    {productivityData.map((p, i) => (
                      <text key={`t${i}`} x={padding + i * xStep} y={padding + h + 16} textAnchor="middle" fontSize="10" fill="#6b7280">{p.name}</text>
                    ))}
                  </g>
                );
              })()}
            </svg>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
            Launch Cycle (Mock)
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">🤖 AI-Powered</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input className="border rounded p-2 text-sm" placeholder="Cycle name" />
            <input className="border rounded p-2 text-sm" type="date" />
            <input className="border rounded p-2 text-sm" type="date" />
            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded px-3 py-2 text-sm hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 shadow-lg" onClick={() => {
              try { localStorage.setItem('weeklyFeedbackLaunched', 'true'); } catch(e) {}
              alert('Weekly Feedback assigned to employees (demo).');
            }}>🚀 Launch</button>
          </div>
          
          <div className="mt-6">
            <h4 className="text-md font-semibold mb-3 flex items-center gap-2">
              Select Participants
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Smart Matching</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Selected: <span className="text-indigo-600 font-medium">{candidateCount}</span></label>
                <button 
                  onClick={selectAllCandidates}
                  className="w-full bg-gray-100 text-gray-700 rounded px-3 py-2 text-sm hover:bg-gray-200 transition-colors"
                >
                  Select All
                </button>
              </div>
            </div>
            
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
              {employeeNames.map((name, index) => (
                <label key={name} className="flex items-center space-x-2 p-2 border rounded hover:bg-indigo-50 cursor-pointer transition-colors">
                  <input 
                    type="checkbox" 
                    className="rounded" 
                    checked={selectedCandidates.includes(name)}
                    onChange={() => toggleCandidate(name)}
                  />
                  <span className="text-sm">{name}</span>
                </label>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              Star Employee
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">🤖 AI-Identified</span>
            </h3>
            <p className="text-2xl font-bold">{starEmployee.name}</p>
            <p className="text-sm text-gray-500">High productivity and low errors</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="p-3 rounded bg-green-50 text-green-700">
                <div className="text-xs">Productivity</div>
                <div className="text-xl font-semibold">{starEmployee.productivity}%</div>
              </div>
              <div className="p-3 rounded bg-red-50 text-red-700">
                <div className="text-xs">Errors</div>
                <div className="text-xl font-semibold">{starEmployee.errors}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              Least Performing
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">🤖 AI-Analyzed</span>
            </h3>
            <p className="text-2xl font-bold">{leastEmployee.name}</p>
            <p className="text-sm text-gray-500">Low productivity with more errors</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="p-3 rounded bg-green-50 text-green-700">
                <div className="text-xs">Productivity</div>
                <div className="text-xl font-semibold">{leastEmployee.productivity}%</div>
              </div>
              <div className="p-3 rounded bg-red-50 text-red-700">
                <div className="text-xs">Errors</div>
                <div className="text-xl font-semibold">{leastEmployee.errors}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              Highlights
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">🤖 AI-Generated</span>
            </h3>
            <ul className="text-sm list-disc ml-5 space-y-2">
              <li>Named employees: Kritika (star), Ashish (least)</li>
              <li>Pending receivables concentrated in Acme and Initech</li>
              <li>Errors trending down week-over-week</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


