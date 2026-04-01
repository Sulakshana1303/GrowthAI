"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, TrendingUp, Target, Lightbulb } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export default function InsightsPage() {
  // Mock data - in a real app, this would come from an API
  const audienceInsights = {
    demographics: "25-34 years old, urban professionals",
    interests: "Technology, productivity, business growth",
    painPoints: "Time management, scaling operations",
    preferredPlatforms: "LinkedIn (60%), Instagram (30%), Twitter (10%)",
  };

  const trendingTopics = [
    "AI automation tools",
    "Remote team productivity",
    "Sustainable business practices",
    "Digital transformation",
  ];

  const competitorInsights = [
    {
      competitor: "Competitor A",
      strength: "Strong brand presence",
      opportunity: "Gap in educational content",
    },
    {
      competitor: "Competitor B",
      strength: "Technical expertise",
      opportunity: "Limited community engagement",
    },
  ];

  const recommendations = [
    "Increase educational content by 40% to capture the learning-focused audience segment.",
    "Launch a weekly newsletter to build direct relationships with decision-makers.",
    "Partner with industry influencers for co-branded content opportunities.",
    "Optimize LinkedIn campaigns with A/B testing for different job titles.",
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">AI Insights</h1>
          <p className="text-slate-600">Data-driven insights to optimize your growth strategy</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Target Audience Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-blue-600" />
                Target Audience Summary
              </CardTitle>
              <CardDescription>Key characteristics of your ideal customers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-slate-500">Demographics</p>
                <p className="text-slate-900">{audienceInsights.demographics}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Interests</p>
                <p className="text-slate-900">{audienceInsights.interests}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Pain Points</p>
                <p className="text-slate-900">{audienceInsights.painPoints}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Preferred Platforms</p>
                <p className="text-slate-900">{audienceInsights.preferredPlatforms}</p>
              </div>
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                Trending Topics
              </CardTitle>
              <CardDescription>Topics gaining traction in your industry</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {trendingTopics.map((topic, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span className="text-slate-900">{topic}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Competitor Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2 text-orange-600" />
                Competitor Insights
              </CardTitle>
              <CardDescription>Analysis of your market competitors</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {competitorInsights.map((comp, index) => (
                <div key={index} className="border-l-4 border-orange-200 pl-4">
                  <p className="font-medium text-slate-900">{comp.competitor}</p>
                  <p className="text-sm text-slate-600">
                    <span className="font-medium">Strength:</span> {comp.strength}
                  </p>
                  <p className="text-sm text-slate-600">
                    <span className="font-medium">Opportunity:</span> {comp.opportunity}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lightbulb className="h-5 w-5 mr-2 text-purple-600" />
                AI Recommendations
              </CardTitle>
              <CardDescription>Actionable insights to improve your strategy</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="flex-shrink-0 w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                    <p className="text-slate-700 text-sm">{rec}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            Generate New Insights
          </Button>
        </div>
      </main>
    </div>
  );
}
