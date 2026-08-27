import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      startup,
      idea,
      industry,
      audience,
      model,
    } = body;

    if (!startup || !idea) {
      return NextResponse.json(
        {
          error: "Startup name and idea are required.",
        },
        {
          status: 400,
        }
      );
    }

    const result = {
      startup,
      idea,
      industry: industry || "AI",
      audience: audience || "Students",
      model: model || "SaaS",

      score: 92,

      marketDemand: {
        value: "High",
        subtitle: "Strong market opportunity",
      },

      competition: {
        value: "Medium",
        subtitle: "Competitive but manageable",
      },

      successRate: {
        value: "84%",
        subtitle: "Predicted by AI",
      },

      marketPotential: 88,
      innovation: 91,
      scalability: 85,
      revenuePotential: 84,

      executiveSummary:
        "The startup shows strong potential with a clear target audience, promising market demand, and opportunities for scalable growth.",

      strengths: [
        "Strong market demand",
        "Clear target audience",
        "Scalable business model",
      ],

      weaknesses: [
        "Competitive market",
        "Requires strong differentiation",
        "Customer acquisition may be challenging",
      ],

      opportunities: [
        "Growing AI adoption",
        "Expansion into new markets",
        "Potential subscription revenue",
      ],

      threats: [
        "Established competitors",
        "Rapid technology changes",
        "Increasing competition",
      ],

      insights: [
        "Focus on a clear niche initially.",
        "Build a strong product differentiation strategy.",
        "Validate customer demand before scaling.",
      ],

      verdict:
        "LaunchLens recommends moving forward with the idea while validating customer demand and differentiation.",
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("API Error:", error);

    return NextResponse.json(
      {
        error: "Failed to analyze startup.",
      },
      {
        status: 500,
      }
    );
  }
}