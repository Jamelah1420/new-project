import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import pdf from 'pdf-parse';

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
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'File is required' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let extractedContent = '';

    // Parse file based on type
    if (file.type === 'text/csv') {
      extractedContent = await parseCSV(buffer);
    } else if (
      file.type === 'application/vnd.ms-excel' ||
      file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ) {
      extractedContent = await parseExcel(buffer);
    } else if (file.type === 'application/pdf') {
      extractedContent = await parsePDF(buffer);
    } else {
      return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 });
    }

    const openai = getOpenAIClient();
    if (!openai) {
      // Return mock data if no API key is configured
      return NextResponse.json({
        explorations: getMockFileExplorations(file.name),
      });
    }

    // Analyze content with AI
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: `You are an expert data analyst. Given file content, identify 4-6 meaningful angles for creating a presentation. Look for:
- Key patterns and trends in the data
- Important sections or categories
- Insights and findings
- Comparisons or relationships
- Problems or opportunities

For each angle, provide:
- A clear title
- A brief description of what this angle covers
- A type (one of: problem-analysis, key-findings, comparison, framework, trends, solution)

Return your response as a JSON array of objects with fields: id, title, description, type.`,
        },
        {
          role: 'user',
          content: `File content (truncated to first 4000 chars):\n\n${extractedContent.slice(0, 4000)}`,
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
    console.error('Error analyzing file:', error);

    // Return mock data on error
    return NextResponse.json({
      explorations: getMockFileExplorations('uploaded-file'),
    });
  }
}

async function parseCSV(buffer: Buffer): Promise<string> {
  const text = buffer.toString('utf-8');
  const result = Papa.parse(text, { header: true });

  let output = 'CSV Data:\n\n';
  output += `Columns: ${result.meta.fields?.join(', ')}\n`;
  output += `Rows: ${result.data.length}\n\n`;
  output += `First few rows:\n`;
  output += JSON.stringify(result.data.slice(0, 10), null, 2);

  return output;
}

async function parseExcel(buffer: Buffer): Promise<string> {
  const workbook = XLSX.read(buffer, { type: 'buffer' });
  let output = 'Excel Data:\n\n';

  workbook.SheetNames.forEach((sheetName) => {
    output += `Sheet: ${sheetName}\n`;
    const sheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(sheet);
    output += `Rows: ${jsonData.length}\n`;
    output += `Sample data:\n${JSON.stringify(jsonData.slice(0, 10), null, 2)}\n\n`;
  });

  return output;
}

async function parsePDF(buffer: Buffer): Promise<string> {
  const data = await pdf(buffer);
  return `PDF Content:\n\nPages: ${data.numpages}\n\nText:\n${data.text}`;
}

function getMockFileExplorations(filename: string) {
  return [
    {
      id: 'exp-1',
      title: 'Data Overview and Summary',
      description: 'Present key metrics, totals, and high-level insights from the data.',
      type: 'key-findings',
    },
    {
      id: 'exp-2',
      title: 'Trend Analysis',
      description: 'Identify and visualize important trends and patterns in the data.',
      type: 'trends',
    },
    {
      id: 'exp-3',
      title: 'Category Breakdown',
      description: 'Break down the data by major categories or segments for detailed analysis.',
      type: 'framework',
    },
    {
      id: 'exp-4',
      title: 'Performance Comparison',
      description: 'Compare different metrics, periods, or segments to highlight differences.',
      type: 'comparison',
    },
    {
      id: 'exp-5',
      title: 'Key Insights and Findings',
      description: 'Highlight the most important discoveries and takeaways from the data.',
      type: 'key-findings',
    },
    {
      id: 'exp-6',
      title: 'Recommendations and Next Steps',
      description: 'Provide actionable recommendations based on the data analysis.',
      type: 'solution',
    },
  ];
}
