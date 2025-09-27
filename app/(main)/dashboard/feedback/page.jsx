"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

export default function FeedbackPage() {
  const [category, setCategory] = React.useState("associate");
  const [severity, setSeverity] = React.useState("low");
  const [text, setText] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [showAssigned, setShowAssigned] = React.useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  const charLimit = 800;

  React.useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const viaParam = params.get('weekly') === '1';
        const launched = localStorage.getItem('weeklyFeedbackLaunched') === 'true' || viaParam;
        if (launched) setShowAssigned(true);
      }
    } catch (_) {}
  }, []);

  return (
    <div className="mt-24 space-y-6 px-4 md:px-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 via-purple-500 via-indigo-500 to-cyan-500 opacity-90" />
        <div className="absolute -right-10 -top-10 opacity-30 w-60 h-60 bg-white rounded-full animate-pulse"></div>
        <div className="absolute -left-10 -bottom-10 opacity-20 w-48 h-48 bg-white rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/10 rounded-full animate-ping"></div>
        <div className="relative px-6 py-10 md:px-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight animate-fade-in">Speak Boldly, Feedback Anonymously</h1>
          <p className="text-white/90 mt-2 max-w-2xl animate-fade-in-delay">Your voice matters. Share appreciation, raise concerns, and help your team grow—confidently and safely.</p>
          <div className="mt-4 flex items-center gap-2 text-white/80">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-sm">Real-time feedback processing</span>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-lg border p-3 bg-white">
                <h3 className="font-semibold mb-1">Anonymity</h3>
                <p className="text-xs text-gray-500 mb-2">Choose how your identity is handled.</p>
                <div className="flex items-center gap-3 text-sm">
                  <label className="inline-flex items-center gap-2"><input type="radio" name="anon" defaultChecked /> Anonymous</label>
                  <label className="inline-flex items-center gap-2"><input type="radio" name="anon" /> Non-anonymous</label>
                </div>
              </div>
              <div className="rounded-lg border p-3 bg-white" id="assigned-flag" style={{ display: showAssigned ? 'block' : 'none' }}>
                <h3 className="font-semibold mb-1 flex items-center gap-2">
                  Assign by HR/Admin
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">🤖 AI-Assigned</span>
                </h3>
                <p className="text-xs text-gray-500 mb-2">HR/Admin can assign reviewers to employees.</p>
                {showAssigned ? (
                  <div className="text-sm rounded bg-emerald-50 border border-emerald-200 p-2">Weekly Feedback assigned to you. Please submit below.</div>
                ) : (
                  <div className="text-xs text-gray-400">No active assignment.</div>
                )}
              </div>
              <div className="rounded-lg border p-3 bg-white">
                <h3 className="font-semibold mb-1 flex items-center gap-2">
                  Request Feedback
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Smart Matching</span>
                </h3>
                <p className="text-xs text-gray-500 mb-3">Employees can request from peers or managers.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <label className="flex items-center p-2 border rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
                    <input type="radio" name="requestFrom" value="manager" className="mr-2" />
                    <span className="text-sm font-medium">Manager</span>
                  </label>
                  <label className="flex items-center p-2 border rounded-lg hover:bg-purple-50 cursor-pointer transition-colors">
                    <input type="radio" name="requestFrom" value="hr" className="mr-2" />
                    <span className="text-sm font-medium">HR</span>
                  </label>
                  <label className="flex items-center p-2 border rounded-lg hover:bg-green-50 cursor-pointer transition-colors">
                    <input type="radio" name="requestFrom" value="team-lead" className="mr-2" />
                    <span className="text-sm font-medium">Team Lead</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600 flex items-center gap-2">
                  Category
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">🤖 AI-Suggested</span>
                </label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-full mt-1 bg-white border-indigo-200 focus:ring-indigo-400">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="meeting">Meeting</SelectItem>
                    <SelectItem value="work">Work Related</SelectItem>
                    <SelectItem value="behaviour">Behaviour</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-gray-600 flex items-center gap-2">
                  Severity
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">Auto-Detected</span>
                </label>
                <Select value={severity} onValueChange={setSeverity}>
                  <SelectTrigger className="w-full mt-1 bg-white border-pink-200 focus:ring-pink-400">
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 flex items-center gap-2">
                Your feedback
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">AI-Enhanced</span>
              </label>
              <Textarea className="mt-1" rows={8} value={text} onChange={(e) => setText(e.target.value.slice(0, charLimit))} placeholder="Write your feedback... AI will help enhance your message for better clarity." />
              <div className="flex items-center justify-between mt-1 text-xs">
                <span className="text-gray-500">Be specific, respectful, and action-focused. AI will help improve clarity.</span>
                <span className={text.length > charLimit * 0.9 ? "text-pink-600" : "text-gray-400"}>{text.length}/{charLimit}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button type="submit" className="bg-gradient-to-r from-fuchsia-600 via-indigo-600 to-cyan-600 hover:opacity-90 flex items-center gap-2">
                🤖 Submit with AI Enhancement
              </Button>
              {submitted && <span className="text-green-600">Submitted (mock)</span>}
            </div>
          </form>
        </CardContent>
      </Card>
      <script dangerouslySetInnerHTML={{ __html: `
        (function(){
          // Simple cross-page demo bridge: toggles assignment banner when localStorage flag is set
          try{
            if (localStorage.getItem('weeklyFeedbackLaunched') === 'true') {
              document.dispatchEvent(new CustomEvent('weekly-feedback-assigned'));
            }
            document.addEventListener('weekly-feedback-assigned', function(){
              var r = document.getElementById('assigned-flag');
            });
          }catch(e){}
        })();
      ` }} />
    </div>
  );
}


