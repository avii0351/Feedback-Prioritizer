// src/store/analysisStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // NEW: Import the 'persist' middleware
import { MessageSquare, AlertTriangle, CheckCircle, BarChart as BarChartIcon } from 'lucide-react';

// (Your type definitions are the same)
type FeedbackItem = { id: number; text: string; priority: string; impact: string; };
type TableFeedbackItem = { id: string; status: string; title: string; source: string; reporter: string; };
type ChartData = { name: string; total: number; };

interface AnalysisState {
  kpiData: any[];
  priorityData: { highPriority: FeedbackItem[], mediumPriority: FeedbackItem[], lowPriority: FeedbackItem[] };
  allFeedbackData: TableFeedbackItem[];
  chartData: ChartData[];
  setResults: (data: { kpiData: any[], priorityData: any, allFeedbackData: any[], chartData: any[] }) => void;
}

// NEW: We are now wrapping our store creation with the 'persist' function
export const useAnalysisStore = create(
  persist<AnalysisState>(
    (set) => ({
      // Initial empty state
      kpiData: [
        { title: "Total Feedback", value: "0", icon: MessageSquare, change: "" },
        { title: "Urgent Issues", value: "0", icon: AlertTriangle, change: "" },
        { title: "Resolved", value: "0", icon: CheckCircle, change: "" },
        { title: "NPS Score", value: "N/A", icon: BarChartIcon, change: "" },
      ],
      priorityData: { highPriority: [], mediumPriority: [], lowPriority: [] },
      allFeedbackData: [],
      chartData: [],

      // The function to update the state
      setResults: (data) => set({
        kpiData: data.kpiData,
        priorityData: data.priorityData,
        allFeedbackData: data.allFeedbackData,
        chartData: data.chartData
      }),
    }),
    {
      name: 'feedback-analysis-storage', // name for the localStorage item
    }
  )
);