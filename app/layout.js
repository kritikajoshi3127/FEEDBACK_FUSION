import { Inter } from "next/font/google";
import Header from "@/components/header";

import "./globals.css";
// Clerk disabled for local frontend-only run
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });
export const metadata = {
  title: "Feedback Fusion",
  description: "An AI-powered feedback platform to collect, analyze, and act on insights",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 via-pink-50 to-cyan-50 relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-cyan-300 to-blue-300 rounded-full opacity-20 animate-bounce"></div>
            <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-full opacity-15 animate-pulse"></div>
            <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-gradient-to-r from-green-300 to-emerald-300 rounded-full opacity-20 animate-bounce"></div>
          </div>
          {children}
        </main>
        <Toaster richColors/>
        <footer className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 py-12 border-t border-blue-100">
          <div className="container mx-auto px-4 text-center">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center justify-center gap-2">
                Feedback Fusion
                <span className="text-xs bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-2 py-1 rounded-full">🤖 AI-Powered</span>
              </h3>
              <p className="text-gray-600 mb-4">Empowering teams through meaningful feedback powered by intelligent automation</p>
            </div>
            <div className="flex justify-center space-x-6 mb-4">
              <span className="text-sm text-gray-500 hover:text-blue-600 cursor-pointer transition-colors">Privacy</span>
              <span className="text-sm text-gray-500 hover:text-blue-600 cursor-pointer transition-colors">Terms</span>
              <span className="text-sm text-gray-500 hover:text-blue-600 cursor-pointer transition-colors">Support</span>
            </div>
            <p className="text-gray-600 text-center">
              © 2025 Feedback Fusion. All rights reserved.<br/>
              <span className="text-xs text-gray-500">This platform is powered by intelligent automation and AI insights</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
