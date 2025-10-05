// src/app/dashboard/insights/page.tsx
"use client";
import { useState, useEffect } from "react"; // NEW: Import useState and useEffect
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FeedbackChart } from "@/components/FeedbackChart";
import { useAnalysisStore } from "@/store/analysisStore";

export default function InsightsPage() {
  // NEW: This logic ensures the data is loaded correctly
  const chartDataFromStore = useAnalysisStore((state) => state.chartData);
  const [chartData, setChartData] = useState(chartDataFromStore);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setChartData(chartDataFromStore);
    setIsHydrated(true);
  }, [chartDataFromStore]);

  if (!isHydrated) {
    return <div>Loading...</div>; // Or a loading skeleton
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Insights & Reporting</h1>
        <p className="mt-1 text-gray-600">Visualizing trends and patterns in customer feedback.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Feedback by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <FeedbackChart data={chartData} />
        </CardContent>
      </Card>
    </div>
  );
}