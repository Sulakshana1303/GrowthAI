"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/components/Navbar";

const onboardingSchema = z.object({
  businessName: z.string().min(1, "Business name is required"),
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  industry: z.string().min(1, "Industry is required"),
  targetAudience: z.string().min(1, "Target audience is required"),
  products: z.string().min(1, "Products/Services description is required"),
});

type OnboardingForm = z.infer<typeof onboardingSchema>;

export default function OnboardingPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<OnboardingForm | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OnboardingForm>({
    resolver: zodResolver(onboardingSchema),
  });

  const onSubmit = (data: OnboardingForm) => {
    setFormData(data);
    setIsSubmitted(true);
  };

  if (isSubmitted && formData) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar showBack backHref="/" backLabel="Home" />
        <div className="flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Business Profile Generated</CardTitle>
            <CardDescription>
              AI has analyzed your business information and created a growth profile.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">{formData.businessName}</h3>
              <p className="text-slate-600">
                Website: {formData.website || "Not provided"}
              </p>
              <p className="text-slate-600">
                Industry: {formData.industry}
              </p>
              <p className="text-slate-600">
                Target Audience: {formData.targetAudience}
              </p>
              <p className="text-slate-600 mt-2">
                Products/Services: {formData.products}
              </p>
            </div>
            <div className="bg-slate-100 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">AI Recommendations</h4>
              <p className="text-sm text-slate-700">
                Based on your {formData.industry} business targeting {formData.targetAudience},
                we recommend focusing on educational content about {formData.products.toLowerCase()}
                with a mix of storytelling and practical tips.
              </p>
            </div>
            <div className="flex space-x-4">
              <Button onClick={() => setIsSubmitted(false)} variant="outline">
                Edit Profile
              </Button>
              <Link href="/dashboard">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                  Continue to Dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar showBack backHref="/" backLabel="Home" />

      <main className="mx-auto max-w-2xl px-4 py-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Business Onboarding</CardTitle>
            <CardDescription>
              Tell us about your business so we can create personalized growth strategies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="businessName" className="block text-sm font-medium text-slate-700 mb-2">
                  Business Name
                </label>
                <Input
                  id="businessName"
                  {...register("businessName")}
                  placeholder="Enter your business name"
                />
                {errors.businessName && (
                  <p className="text-red-500 text-sm mt-1">{errors.businessName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="website" className="block text-sm font-medium text-slate-700 mb-2">
                  Website URL
                </label>
                <Input
                  id="website"
                  type="url"
                  {...register("website")}
                  placeholder="https://yourwebsite.com"
                />
                {errors.website && (
                  <p className="text-red-500 text-sm mt-1">{errors.website.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-slate-700 mb-2">
                  Industry / Category
                </label>
                <Input
                  id="industry"
                  {...register("industry")}
                  placeholder="e.g., Technology, Retail, Healthcare"
                />
                {errors.industry && (
                  <p className="text-red-500 text-sm mt-1">{errors.industry.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="targetAudience" className="block text-sm font-medium text-slate-700 mb-2">
                  Target Audience
                </label>
                <Input
                  id="targetAudience"
                  {...register("targetAudience")}
                  placeholder="e.g., Young professionals, Small business owners"
                />
                {errors.targetAudience && (
                  <p className="text-red-500 text-sm mt-1">{errors.targetAudience.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="products" className="block text-sm font-medium text-slate-700 mb-2">
                  Products / Services
                </label>
                <Textarea
                  id="products"
                  {...register("products")}
                  placeholder="Describe your main products or services"
                  rows={4}
                />
                {errors.products && (
                  <p className="text-red-500 text-sm mt-1">{errors.products.message}</p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                size="lg"
              >
                Generate Business Profile
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
