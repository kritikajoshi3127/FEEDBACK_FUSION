"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { LayoutDashboard } from "lucide-react";
// Clerk disabled for local frontend-only run

const HeroSection = () => {
  const imageRef = useRef();
  const isSignedIn = false;

  useEffect(() => {
    const imageElement = imageRef.current;
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100;

      if (scrollPosition > scrollThreshold) {
        imageElement.classList.add("scrolled");
      } else {
        imageElement.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="pb-20 px-4">
      <div className="container mx-auto text-center">
        <h1 className="text-5xl md:text-8xl lg:text-[105px] pb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-fade-in">
          Manage your Feedback <br />
          with Intelligence
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-fade-in-delay">
          An AI powered Feedback Platform that helps you track , Analyze, and Optimize your work insights.
        </p>
        <div className="flex justify-center space-x-4">
          <Link href="/dashboard">
            <Button size="lg" className="px-8 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition-all hover:scale-105 shadow-lg">
              <LayoutDashboard size={18} />
              Go to Dashboard
            </Button>
          </Link>
          {!isSignedIn && (
            <Link href="/dashboard/roles">
              <Button variant="outline" size="lg" className="px-8 border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50 transition-all hover:scale-105">
                Choose Role
              </Button>
            </Link>
          )}
        </div>
        <div className="hero-image-wrapper">
          <div ref={imageRef} className="hero-image">
            <Image
              src="/Dashboard.PNG"
              width={1280}
              height={720}
              alt="Dashboard Preview"
              priority
              className="rounded-lg shadow-2xl border mx-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
