"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Globe, Users, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export default function CalendarPage() {
  // Mock data - in a real app, this would come from an API
  const weeklyContent = [
    {
      day: "Monday",
      platform: "Instagram",
      icon: Globe,
      theme: "Product Highlight",
      content: "Showcase your core product features with a behind-the-scenes look at how it helps customers.",
      caption: "Transform your workflow with our latest update! 🚀 #Productivity #TechTips",
    },
    {
      day: "Tuesday",
      platform: "LinkedIn",
      icon: Users,
      theme: "Industry Insights",
      content: "Share valuable insights about your industry with actionable tips for your audience.",
      caption: "5 ways to boost team productivity in 2024 💡 #Leadership #BusinessTips",
    },
    {
      day: "Wednesday",
      platform: "Instagram",
      icon: Globe,
      theme: "User Story",
      content: "Feature a customer success story with their testimonial and results.",
      caption: "Meet Sarah - she increased her team's efficiency by 40%! ⭐ #SuccessStory #CustomerLove",
    },
    {
      day: "Thursday",
      platform: "Twitter",
      icon: MessageCircle,
      theme: "Quick Tip",
      content: "Share a quick, actionable tip related to your product or industry.",
      caption: "Pro tip: Automate your repetitive tasks to focus on what matters! ⚡ #ProductivityHacks",
    },
    {
      day: "Friday",
      platform: "LinkedIn",
      icon: Users,
      theme: "Weekend Preview",
      content: "Tease upcoming content or features while engaging with your community.",
      caption: "What's coming next? Stay tuned for our deep dive into AI automation! 🤖 #ComingSoon",
    },
    {
      day: "Saturday",
      platform: "Instagram",
      icon: Globe,
      theme: "Fun Fact",
      content: "Share an interesting fact related to your industry with engaging visuals.",
      caption: "Did you know? 70% of businesses plan to increase AI adoption this year! 📈 #AI #FutureOfWork",
    },
    {
      day: "Sunday",
      platform: "Twitter",
      icon: MessageCircle,
      theme: "Reflection",
      content: "Reflect on the week's achievements and preview the upcoming week.",
      caption: "Wrapping up an amazing week of growth! What's your biggest win? 🏆 #WeeklyReflection",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Weekly Content Calendar</h1>
          <p className="text-slate-600">AI-generated content plan optimized for your audience engagement</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {weeklyContent.map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{item.day}</CardTitle>
                  <item.icon className="h-5 w-5 text-slate-500" />
                </div>
                <CardDescription className="font-medium text-blue-600">
                  {item.theme}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-slate-700">{item.content}</p>
                <div className="bg-slate-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-slate-900 mb-1">Sample Caption:</p>
                  <p className="text-sm text-slate-700 italic">"{item.caption}"</p>
                </div>
                <Button size="sm" className="w-full" variant="outline">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Schedule Post
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            Generate New Calendar
          </Button>
        </div>
      </main>
    </div>
  );
}
