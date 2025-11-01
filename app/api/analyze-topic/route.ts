import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const getOpenAIClient = () => {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
};

export async function POST(request: NextRequest) {
  try {
    const { topic } = await request.json();

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    const openai = getOpenAIClient();
    if (!openai) {
      // Return mock data if no API key is configured
      return NextResponse.json({
        explorations: getMockExplorations(topic),
      });
    }

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: `You are an expert presentation analyst. Given a topic, identify 4-6 meaningful exploration directions that would make for a comprehensive presentation. For each direction, provide:
- A clear title
- A brief description of what this angle covers
- A type (one of: problem-analysis, key-findings, comparison, framework, trends, solution)

Return your response as a JSON array of objects with fields: id, title, description, type.`,
        },
        {
          role: 'user',
          content: `Topic: ${topic}`,
        },
      ],
      response_format: { type: 'json_object' },
    });

    const result = JSON.parse(completion.choices[0].message.content || '{}');
    const explorations = result.explorations || [];

    // Ensure each exploration has an ID
    const explorationsWithIds = explorations.map((exp: any, idx: number) => ({
      ...exp,
      id: exp.id || `exp-${idx}`,
    }));

    return NextResponse.json({ explorations: explorationsWithIds });
  } catch (error) {
    console.error('Error analyzing topic:', error);

    // Return mock data on error
    const { topic } = await request.json();
    return NextResponse.json({
      explorations: getMockExplorations(topic),
    });
  }
}

function getMockExplorations(topic: string) {
  return [
    {
      id: 'exp-1',
      title: `Understanding ${topic}: Core Concepts`,
      description: 'Break down the fundamental concepts and establish a clear foundation for the presentation.',
      type: 'framework',
    },
    {
      id: 'exp-2',
      title: 'Current State and Key Challenges',
      description: 'Analyze the present situation, identifying major challenges and pain points.',
      type: 'problem-analysis',
    },
    {
      id: 'exp-3',
      title: 'Data-Driven Insights and Trends',
      description: 'Explore relevant statistics, trends, and data points that illuminate the topic.',
      type: 'key-findings',
    },
    {
      id: 'exp-4',
      title: 'Comparative Analysis',
      description: 'Compare different approaches, solutions, or perspectives on the topic.',
      type: 'comparison',
    },
    {
      id: 'exp-5',
      title: 'Future Outlook and Opportunities',
      description: 'Discuss emerging trends, potential developments, and opportunities.',
      type: 'trends',
    },
    {
      id: 'exp-6',
      title: 'Actionable Recommendations',
      description: 'Present practical solutions, strategies, and next steps.',
      type: 'solution',
    },
  ];
}
