# AI PPT Generator

Create professional PowerPoint presentations from any topic or file using AI. Powered by Bloom AI technology.

## Features

### 🧠 Understands Topics, Builds Ideas Before Slides
Instead of jumping straight to random slides, Bloom starts by understanding your topic. It suggests meaningful exploration directions—like problem analysis, key findings, comparisons, or frameworks—so your presentation thinks before it speaks.

### 📊 Turns Your Files into Insightful Storylines
Upload Excel, CSV, or a PDF and Bloom doesn't just extract text—it reads it. It identifies patterns, key sections, and data points, then organizes them into clear angles you can build into your presentation. No more copying tables or summarizing by hand.

### ✨ Lets You Choose the Content, Then Builds the PPT for You
You stay in control. Pick the ideas or insights you want, then Bloom turns them into a PPT with a logical structure and clean slide layouts. Choose a template you like, adjust as needed, and export to PowerPoint in one click.

## Tech Stack

- **Frontend**: Next.js 15 with React 19
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-4
- **File Processing**:
  - `xlsx` for Excel files
  - `papaparse` for CSV files
  - `pdf-parse` for PDF files
- **PPT Generation**: PptxGenJS
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key (optional - app will use mock data without it)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-ppt-generator
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4-turbo-preview
```

Note: If you don't have an OpenAI API key, the app will work with mock data for demonstration purposes.

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Creating a Presentation from a Topic

1. Click "Start with a Topic" on the homepage
2. Enter your topic or choose from examples
3. Click "Analyze Topic" to get AI-powered exploration suggestions
4. Select the exploration directions you want to include
5. Review the generated content structure
6. Choose a template design
7. Preview your slides and download as PowerPoint

### Creating a Presentation from a File

1. Click "Upload a File" on the homepage
2. Upload an Excel (.xlsx, .xls), CSV, or PDF file
3. The AI will analyze your file and suggest presentation angles
4. Select the angles you want to explore
5. Review the generated content structure
6. Choose a template design
7. Preview your slides and download as PowerPoint

## Available Templates

- **Professional Blue**: Clean and corporate design perfect for business presentations
- **Modern Purple**: Contemporary design with vibrant colors for creative projects
- **Minimal Gray**: Simple and elegant design focusing on content
- **Vibrant Orange**: Energetic and bold design for impactful presentations
- **Nature Green**: Fresh and natural design for environmental or wellness topics
- **Elegant Navy**: Sophisticated design for formal presentations

## Project Structure

```
ai-ppt-generator/
├── app/
│   ├── api/
│   │   ├── analyze-topic/     # API route for topic analysis
│   │   ├── analyze-file/      # API route for file analysis
│   │   ├── generate-content/  # API route for content generation
│   │   └── generate-ppt/      # API route for PPT generation
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page component
├── components/
│   ├── FileUploader.tsx       # File upload component
│   ├── TopicInput.tsx         # Topic input component
│   ├── ExplorationSuggestions.tsx  # Exploration selection UI
│   ├── ContentSelector.tsx    # Content generation UI
│   ├── TemplateSelector.tsx   # Template selection UI
│   └── PresentationPreview.tsx     # Preview and download UI
├── .env.example               # Environment variables template
├── package.json               # Project dependencies
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## API Routes

### POST /api/analyze-topic
Analyzes a topic and returns exploration directions.

**Request:**
```json
{
  "topic": "Climate Change and Renewable Energy"
}
```

**Response:**
```json
{
  "explorations": [
    {
      "id": "exp-1",
      "title": "Understanding Climate Change",
      "description": "Core concepts and scientific basis",
      "type": "framework"
    }
  ]
}
```

### POST /api/analyze-file
Analyzes an uploaded file and returns exploration directions.

**Request:** FormData with file

**Response:**
```json
{
  "explorations": [...]
}
```

### POST /api/generate-content
Generates slide content based on selected explorations.

**Request:**
```json
{
  "explorations": [...]
}
```

**Response:**
```json
{
  "content": {
    "slides": [
      {
        "title": "Slide Title",
        "points": ["Point 1", "Point 2"]
      }
    ]
  }
}
```

### POST /api/generate-ppt
Generates a PowerPoint file.

**Request:**
```json
{
  "content": {...},
  "template": "professional"
}
```

**Response:** PowerPoint file (binary)

## Development

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key (optional)
- `OPENAI_MODEL`: OpenAI model to use (default: gpt-4-turbo-preview)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
