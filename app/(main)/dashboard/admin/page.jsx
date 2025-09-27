"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminPanelPage() {
  const recentFeedback = [
    { id: 1, from: "Anonymous", category: "Meeting", content: "Great presentation skills, could improve time management", timestamp: "2 hours ago", sentiment: "positive" },
    { id: 2, from: "Kritika", category: "Work Related", content: "Excellent code quality, suggest more documentation", timestamp: "4 hours ago", sentiment: "positive" },
    { id: 3, from: "Ashish", category: "Behaviour", content: "Helpful team player, needs to speak up more in meetings", timestamp: "6 hours ago", sentiment: "neutral" },
    { id: 4, from: "Anonymous", category: "Meeting", content: "Clear communication, could be more punctual", timestamp: "1 day ago", sentiment: "neutral" },
    { id: 5, from: "Harman", category: "Work Related", content: "Strong problem-solving skills, improve code review turnaround", timestamp: "2 days ago", sentiment: "positive" },
  ];

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case "positive": return "text-green-600 bg-green-50";
      case "negative": return "text-red-600 bg-red-50";
      default: return "text-yellow-600 bg-yellow-50";
    }
  };

  return (
    <div className="mt-24 space-y-6 px-4 md:px-8">
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Admin Panel</h1>
        <div className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-sm font-medium text-purple-700 flex items-center gap-2">
          🤖 AI-Powered Live Feed
        </div>
      </div>

      <Card className="border-2 border-gradient-to-r from-purple-200 to-pink-200">
        <CardContent className="pt-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            Recent Feedback
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">AI-Processed</span>
          </h2>
          <div className="space-y-4">
            {recentFeedback.map((feedback) => (
              <div key={feedback.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-gray-900">{feedback.from}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(feedback.sentiment)}`}>
                      {feedback.sentiment}
                    </span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {feedback.category}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">{feedback.timestamp}</span>
                </div>
                <p className="text-gray-700">{feedback.content}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
