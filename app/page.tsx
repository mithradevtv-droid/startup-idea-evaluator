
"use client";

import { useState } from "react";

interface EvaluationResult {
  marketSize: number;
  competition: number;
  feasibility: number;
  businessModel: number;
  strengths: string[];
  risks: string[];
  recommendations: string[];
  verdict: string;
}

export default function Home() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EvaluationResult | null>(null);

  async function evaluateIdea() {
    if (!idea.trim()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea }),
      });

      const data = await response.json();

      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to evaluate idea");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4">
          AI Startup Validator
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Validate your startup idea using AI
        </p>

        <div className="bg-white rounded-xl shadow-md p-6">
          <textarea
            rows={8}
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe your startup idea..."
            className="w-full border rounded-lg p-4"
          />

          <button
            onClick={evaluateIdea}
            disabled={loading}
            className="mt-4 bg-black text-white px-6 py-3 rounded-lg"
          >
            {loading ? "Analyzing..." : "Evaluate Idea"}
          </button>
        </div>

        {result && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-white p-4 rounded-xl shadow">
                <h3 className="font-semibold">Market Size</h3>
                <p className="text-3xl font-bold">
                  {result.marketSize}/10
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                <h3 className="font-semibold">Competition</h3>
                <p className="text-3xl font-bold">
                  {result.competition}/10
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                <h3 className="font-semibold">Feasibility</h3>
                <p className="text-3xl font-bold">
                  {result.feasibility}/10
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                <h3 className="font-semibold">Business Model</h3>
                <p className="text-3xl font-bold">
                  {result.businessModel}/10
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6 mt-8">
              <h2 className="text-2xl font-bold mb-4">
                Verdict
              </h2>

              <p className="text-lg">
                {result.verdict}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="text-xl font-bold mb-4">
                  Strengths
                </h2>

                <ul className="list-disc ml-5 space-y-2">
                  {result.strengths.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="text-xl font-bold mb-4">
                  Risks
                </h2>

                <ul className="list-disc ml-5 space-y-2">
                  {result.risks.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="text-xl font-bold mb-4">
                  Recommendations
                </h2>

                <ul className="list-disc ml-5 space-y-2">
                  {result.recommendations.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}