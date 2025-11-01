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
    const { explorations } = await request.json();

    if (!explorations || !Array.isArray(explorations)) {
      return NextResponse.json({ error: 'Explorations are required' }, { status: 400 });
    }

    const openai = getOpenAIClient();
    if (!openai) {
      // Return mock data if no API key is configured
      return NextResponse.json({
        content: getMockContent(explorations),
      });
    }

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: `You are an expert presentation designer. Given a set of exploration directions, create a logical slide structure for a presentation.

For each exploration, generate 2-4 slides with:
- A clear, concise title
- 3-5 key points or bullet points
- Logical flow and progression

Start with a title slide, then cover each exploration in order, and end with a conclusion/next steps slide.

Return your response as JSON with this structure:
{
  "slides": [
    {
      "title": "Slide Title",
      "points": ["Point 1", "Point 2", "Point 3"]
    }
  ]
}`,
        },
        {
          role: 'user',
          content: `Create a presentation structure for these explorations:\n\n${JSON.stringify(explorations, null, 2)}`,
        },
      ],
      response_format: { type: 'json_object' },
    });

    const content = JSON.parse(completion.choices[0].message.content || '{}');

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Error generating content:', error);

    // Return mock data on error
    const { explorations } = await request.json();
    return NextResponse.json({
      content: getMockContent(explorations),
    });
  }
}

function getMockContent(explorations: any[]) {
  const slides = [
    {
      title: 'Presentation Overview',
      points: [
        'Welcome and introduction',
        'Agenda and objectives',
        'Key topics to be covered',
      ],
    },
  ];

  explorations.forEach((exploration) => {
    slides.push({
      title: exploration.title,
      points: [
        'Key concept and overview',
        'Important findings and insights',
        'Relevant data and examples',
        'Implications and considerations',
      ],
    });

    // Add a detail slide for each exploration
    slides.push({
      title: `${exploration.title}: Deep Dive`,
      points: [
        'Detailed analysis',
        'Supporting evidence',
        'Expert perspectives',
      ],
    });
  });

  slides.push({
    title: 'Key Takeaways',
    points: [
      'Summary of main points',
      'Critical insights',
      'Important conclusions',
    ],
  });

  slides.push({
    title: 'Next Steps',
    points: [
      'Action items',
      'Recommendations',
      'Follow-up activities',
    ],
  });

  return { slides };
}
