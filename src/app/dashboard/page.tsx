"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, AlertTriangle, CheckCircle, BarChart as BarChartIcon, ClipboardPaste, Upload, Mail } from "lucide-react";
import { FeedbackChart } from "@/components/FeedbackChart";
import { useAnalysisStore } from "@/store/analysisStore";
import Papa from 'papaparse';

// Type Definitions
type FeedbackItem = { id: number; text: string; priority: string; impact: string; };

export default function DashboardPage() {
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('paste');
    const [pasteText, setPasteText] = useState('');
    const [fileName, setFileName] = useState('');
    const [feedbackToAnalyze, setFeedbackToAnalyze] = useState<string[]>([]);

    // Get data and the "setResults" function from our shared store
    const { kpiData, priorityData, chartData, setResults } = useAnalysisStore();

    // This logic makes sure we see the data from the store when the page loads
    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setFileName(file.name);
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const feedbackColumn = results.data.map((row: any) => row.feedback).filter(Boolean);
                setFeedbackToAnalyze(feedbackColumn as string[]);
            }
        });
    };

    const handleAnalyzeClick = async () => {
        let feedbackList: string[] = [];
        if (activeTab === 'paste') {
            feedbackList = pasteText.split(/\r?\n/).filter(line => line.trim() !== '');
        } else if (activeTab === 'upload') {
            feedbackList = feedbackToAnalyze;
        }
        if (feedbackList.length === 0) {
            alert("Please provide some feedback to analyze.");
            return;
        }
        setLoading(true);
        try {
            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ feedback: feedbackList })
            });
            if (!response.ok) throw new Error('API request failed');
            const data = await response.json();

            const highPriorityItems = data.priorityData.highPriority || [];
            const newKpiData = [
                { title: "Total Feedback", value: String(data.allFeedbackData.length), icon: MessageSquare },
                { title: "Urgent Issues", value: String(highPriorityItems.length), icon: AlertTriangle },
                { title: "Resolved", value: "0", icon: CheckCircle },
                { title: "NPS Score", value: "N/A", icon: BarChartIcon },
            ];
            setResults({
                kpiData: newKpiData,
                priorityData: data.priorityData,
                allFeedbackData: data.allFeedbackData,
                chartData: data.chartData
            });
        } catch (error) {
            console.error("Analysis failed:", error);
            alert("Analysis failed. Make sure Ollama is running and check the terminal for errors.");
        } finally {
            setLoading(false);
        }
    };

  if (!isHydrated) {
    return <div>Loading Dashboard...</div>;
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl shadow-sm mb-10">
        <div className="flex border-b border-gray-200">
            <button onClick={() => setActiveTab('paste')} className={`flex items-center px-4 py-2 font-semibold ${activeTab === 'paste' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}><ClipboardPaste className="mr-2 h-5 w-5"/> Paste Text</button>
            <button onClick={() => setActiveTab('upload')} className={`flex items-center px-4 py-2 font-semibold ${activeTab === 'upload' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}><Upload className="mr-2 h-5 w-5"/> Upload File</button>
            <button onClick={() => setActiveTab('mail')} className={`flex items-center px-4 py-2 font-semibold ${activeTab === 'mail' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}><Mail className="mr-2 h-5 w-5"/> Connect Email</button>
        </div>
        <div className="pt-6">
            {activeTab === 'paste' && <textarea className="w-full h-32 p-3 border rounded-lg" value={pasteText} onChange={(e) => setPasteText(e.target.value)} placeholder="Paste feedback here..."/>}
            {activeTab === 'upload' && <div><label className="cursor-pointer bg-white border border-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-100">Browse Files...<input type="file" className="hidden" accept=".csv" onChange={handleFileChange} /></label><span className="ml-4 text-gray-600">{fileName || "No file selected"}</span></div>}
            {activeTab === 'mail' && <p className="text-gray-500">Email connection feature coming soon!</p>}
        </div>
        <button onClick={handleAnalyzeClick} disabled={loading} className="mt-6 w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400">{loading ? "Analyzing..." : "Analyze Feedback"}</button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium text-gray-500">{kpi.title}</CardTitle><kpi.icon className="h-5 w-5 text-gray-400" /></CardHeader><CardContent><div className="text-3xl font-bold text-gray-900">{kpi.value}</div></CardContent></Card>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Priority Matrix</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Card className="border-red-200 col-span-1 sm:col-span-2"><CardHeader><CardTitle className="text-red-600">High Priority / Urgent</CardTitle></CardHeader><CardContent className="space-y-4">{priorityData.highPriority.map((item) => (<div key={item.id} className="p-3 bg-gray-50 rounded-lg"><p className="text-sm text-gray-800">{item.text}</p><Badge variant={item.impact === 'High' ? 'destructive' : 'secondary'} className="mt-2">{item.impact} Impact</Badge></div>))}</CardContent></Card>
              <Card className="border-yellow-200"><CardHeader><CardTitle className="text-yellow-600">Medium Priority / Important</CardTitle></CardHeader><CardContent className="space-y-4">{priorityData.mediumPriority.map((item) => (<div key={item.id} className="p-3 bg-gray-50 rounded-lg"><p className="text-sm text-gray-800">{item.text}</p><Badge variant={'default'} className="mt-2">{item.impact} Impact</Badge></div>))}</CardContent></Card>
              <Card className="border-gray-200"><CardHeader><CardTitle className="text-gray-600">Low Priority</CardTitle></CardHeader><CardContent className="space-y-4">{priorityData.lowPriority.map((item) => (<div key={item.id} className="p-3 bg-gray-50 rounded-lg"><p className="text-sm text-gray-800">{item.text}</p><Badge variant="secondary" className="mt-2">{item.impact} Impact</Badge></div>))}</CardContent></Card>
            </div>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Feedback by Category</h2>
            <Card>
                <CardContent className="pt-6">
                    <FeedbackChart data={chartData} />
                </CardContent>
            </Card>
          </div>
      </div>
    </div>
  );
}