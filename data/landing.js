import {
    BarChart3,
    Receipt,
    PieChart,
    CreditCard,
    Globe,
    Zap,
  } from "lucide-react";
  
  // Stats Data
export const statsData = [
  {
    value: "50",
    label: "Active Users",
  },
  {
    value: "70",
    label: "Feedback Tracked",
  },
  {
    value: "99.9%",
    label: "Uptime",
  },
  {
    value: "4.9/5",
    label: "User Rating",
  },
];
  
  // Features Data
export const featuresData = [
  {
    icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
    title: "Advanced Feedback Analytics",
    description:
      "Gain insights into feedback trends, sentiment, and categories with AI analytics",
  },
  {
    icon: <PieChart className="h-8 w-8 text-blue-600" />,
    title: "Feedback Categorization",
    description: "Automatically organize feedback by Performance, Quality, Process, and more",
  },
  {
    icon: <Zap className="h-8 w-8 text-blue-600" />,
    title: "Automated Insights",
    description: "Get AI-powered suggestions to improve processes and stakeholder satisfaction",
  },
];
  
  // How It Works Data
export const howItWorksData = [
  {
    icon: <Globe className="h-8 w-8 text-blue-600" />,
    title: "1. Create Your Account",
    description: "Sign up and set your feedback categories and preferences",
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
    title: "2. Collect Feedback",
    description: "Submit or import feedback, optionally anonymously, across teams and vendors",
  },
  {
    icon: <PieChart className="h-8 w-8 text-blue-600" />,
    title: "3. Analyze & Improve",
    description: "Review trends and get AI suggestions to drive continuous improvement",
  },
];
  
  // Testimonials Data
export const testimonialsData = [
  {
    name: "Sarah Johnson",
    role: "Project Manager",
    image: "https://randomuser.me/api/portraits/women/75.jpg",
    quote:
      "Feedback Fusion helped our team centralize feedback and act on insights faster. The category and trend views are invaluable.",
  },
  {
    name: "Michael Chen",
    role: "Vendor Relations Lead",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    quote:
      "Submitting and tracking vendor feedback is now super simple. Anonymous mode encourages honest input without friction.",
  },
  {
    name: "Emily Rodriguez",
    role: "Operations Head",
    image: "https://randomuser.me/api/portraits/women/74.jpg",
    quote:
      "The AI insights in Feedback Fusion highlight process gaps we would have missed. It’s become part of our review cadence.",
  },
];