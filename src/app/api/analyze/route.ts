// src/app/api/analyze/route.ts
import { NextRequest, NextResponse } from "next/server";

type AIResponseItem = { id: number; text: string; priority: string; impact: string; category: string; };

// CORRECTED a typo in the function definition below (AIResponseItem)
async function analyzeSingleFeedback(feedbackText: string, id: number): Promise<AIResponseItem> {
  const prompt = `
    You are an expert product feedback analyst. Your task is to analyze a single customer feedback item and classify it.

    You must assign a 'priority' from these exact options: "High Priority / Urgent", "Medium Priority / Important", "Low Priority".
    You must assign an 'impact' from these exact options: "High", "Medium", "Low".
    You must assign a 'category' from these exact options: "Bug Report", "Feature Request", "UI/UX Feedback", "Performance Issue", "Other".

    Here are some examples of how to classify feedback:
    - Example 1 Input: "I can't log in, the app crashes every time! My whole team is blocked."
    - Example 1 Output: {"id": 1, "text": "I can't log in, the app crashes every time! My whole team is blocked.", "priority": "High Priority / Urgent", "impact": "High", "category": "Bug Report"}

    - Example 2 Input: "It would be nice if you added a dark mode."
    - Example 2 Output: {"id": 2, "text": "It would be nice if you added a dark mode.", "priority": "Low Priority", "impact": "Low", "category": "Feature Request"}

    - Example 3 Input: "The new reports page is very slow to load."
    - Example 3 Output: {"id": 3, "text": "The new reports page is very slow to load.", "priority": "Medium Priority / Important", "impact": "Medium", "category": "Performance Issue"}

    You MUST respond with a single, valid JSON object and nothing else. Do not include any other text, explanations, or markdown.
    The JSON object must follow the exact structure from the examples.

    Now, analyze the following feedback item. The id for this feedback is ${id}.
    Feedback to analyze: "${feedbackText}"
  `;

  const ollamaResponse = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'gemma:2b',
      prompt: prompt,
      format: 'json',
      stream: false,
    }),
  });

  if (!ollamaResponse.ok) { throw new Error(`Ollama API failed for item: ${feedbackText}`); }
  const ollamaData = await ollamaResponse.json();
  return JSON.parse(ollamaData.response);
}


export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const feedbackList: string[] = body.feedback;

    if (!feedbackList || feedbackList.length === 0) {
      return NextResponse.json({ error: "No feedback provided" }, { status: 400 });
    }

    const analysisPromises = feedbackList.map((feedback, index) => analyzeSingleFeedback(feedback, index + 1));
    const analysisArray = await Promise.all(analysisPromises);

    const categoryCounts: { [key: string]: number } = { "Bugs": 0, "Features": 0, "UI/UX": 0, "Performance": 0, "Other": 0 };
    analysisArray.forEach(item => {
        if (item.category === "Bug Report") categoryCounts["Bugs"]++;
        else if (item.category === "Feature Request") categoryCounts["Features"]++;
        else if (item.category === "UI/UX Feedback") categoryCounts["UI/UX"]++;
        else if (item.category === "Performance Issue") categoryCounts["Performance"]++;
        else categoryCounts["Other"]++;
    });
    const chartData = Object.entries(categoryCounts).map(([name, total]) => ({ name, total }));

    const formattedResponse = {
      priorityData: {
        highPriority: analysisArray.filter(item => item.priority === "High Priority / Urgent"),
        mediumPriority: analysisArray.filter(item => item.priority === "Medium Priority / Important"),
        lowPriority: analysisArray.filter(item => item.priority === "Low Priority"),
      },
      allFeedbackData: analysisArray.map(item => ({
        ...item, id: `FB-${String(item.id).padStart(3, '0')}`, status: 'Open', source: 'In-App', reporter: 'User', title: item.text,
      })),
      chartData: chartData,
    };

    return NextResponse.json(formattedResponse);

  } catch (error) {
    console.error("Error in /api/analyze:", error);
    return NextResponse.json({ error: "Failed to analyze feedback with local AI." }, { status: 500 });
  }
}