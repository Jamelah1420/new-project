'use client';

import { useState } from 'react';
import { Sparkles, Upload, Brain, FileText, CheckCircle2, Download } from 'lucide-react';
import FileUploader from '@/components/FileUploader';
import TopicInput from '@/components/TopicInput';
import ExplorationSuggestions from '@/components/ExplorationSuggestions';
import ContentSelector from '@/components/ContentSelector';
import TemplateSelector from '@/components/TemplateSelector';
import PresentationPreview from '@/components/PresentationPreview';

type Step = 'input' | 'exploration' | 'selection' | 'template' | 'preview';

export default function Home() {
  const [currentStep, setCurrentStep] = useState<Step>('input');
  const [inputType, setInputType] = useState<'topic' | 'file' | null>(null);
  const [topic, setTopic] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [explorations, setExplorations] = useState<any[]>([]);
  const [selectedExplorations, setSelectedExplorations] = useState<string[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [generatedContent, setGeneratedContent] = useState<any>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI PPT Generator</h1>
              <p className="text-sm text-gray-600">Powered by Bloom AI</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Only show on initial step */}
      {currentStep === 'input' && !inputType && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Create PPT Slides from Any Topic or File with AI
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Type a topic or upload files like Excel, CSV, and PDF. Bloom understands your content
              and builds professional PowerPoint slides automatically.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Understands Topics, Builds Ideas Before Slides
              </h3>
              <p className="text-gray-600">
                Instead of jumping straight to random slides, Bloom starts by understanding your topic.
                It suggests meaningful exploration directions—like problem analysis, key findings,
                comparisons, or frameworks—so your presentation thinks before it speaks.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Turns Your Files into Insightful Storylines
              </h3>
              <p className="text-gray-600">
                Upload Excel, CSV, or a PDF and Bloom doesn't just extract text—it reads it.
                It identifies patterns, key sections, and data points, then organizes them into
                clear angles you can build into your presentation.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Lets You Choose the Content, Then Builds the PPT for You
              </h3>
              <p className="text-gray-600">
                You stay in control. Pick the ideas or insights you want, then Bloom turns them into
                a PPT with a logical structure and clean slide layouts. Choose a template you like,
                adjust as needed, and export to PowerPoint in one click.
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex justify-center gap-6">
            <button
              onClick={() => setInputType('topic')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Start with a Topic
            </button>
            <button
              onClick={() => setInputType('file')}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Upload className="w-5 h-5" />
              Upload a File
            </button>
          </div>
        </section>
      )}

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        {inputType && (
          <div className="mb-12">
            <div className="flex items-center justify-between max-w-4xl mx-auto">
              <StepIndicator
                number={1}
                label="Input"
                active={currentStep === 'input'}
                completed={currentStep !== 'input'}
              />
              <div className="flex-1 h-1 bg-gray-200 mx-2">
                <div
                  className={`h-full bg-blue-600 transition-all ${
                    currentStep !== 'input' ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
              <StepIndicator
                number={2}
                label="Explore"
                active={currentStep === 'exploration'}
                completed={currentStep !== 'input' && currentStep !== 'exploration'}
              />
              <div className="flex-1 h-1 bg-gray-200 mx-2">
                <div
                  className={`h-full bg-blue-600 transition-all ${
                    currentStep === 'selection' || currentStep === 'template' || currentStep === 'preview' ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
              <StepIndicator
                number={3}
                label="Select"
                active={currentStep === 'selection'}
                completed={currentStep === 'template' || currentStep === 'preview'}
              />
              <div className="flex-1 h-1 bg-gray-200 mx-2">
                <div
                  className={`h-full bg-blue-600 transition-all ${
                    currentStep === 'template' || currentStep === 'preview' ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
              <StepIndicator
                number={4}
                label="Generate"
                active={currentStep === 'template' || currentStep === 'preview'}
                completed={false}
              />
            </div>
          </div>
        )}

        {/* Step Content */}
        {inputType === 'topic' && currentStep === 'input' && (
          <TopicInput
            topic={topic}
            setTopic={setTopic}
            onNext={(explorationData) => {
              setExplorations(explorationData);
              setCurrentStep('exploration');
            }}
            onBack={() => setInputType(null)}
          />
        )}

        {inputType === 'file' && currentStep === 'input' && (
          <FileUploader
            file={uploadedFile}
            setFile={setUploadedFile}
            onNext={(explorationData) => {
              setExplorations(explorationData);
              setCurrentStep('exploration');
            }}
            onBack={() => setInputType(null)}
          />
        )}

        {currentStep === 'exploration' && (
          <ExplorationSuggestions
            explorations={explorations}
            selectedExplorations={selectedExplorations}
            setSelectedExplorations={setSelectedExplorations}
            onNext={() => setCurrentStep('selection')}
            onBack={() => setCurrentStep('input')}
          />
        )}

        {currentStep === 'selection' && (
          <ContentSelector
            explorations={explorations.filter(e => selectedExplorations.includes(e.id))}
            onNext={(content) => {
              setGeneratedContent(content);
              setCurrentStep('template');
            }}
            onBack={() => setCurrentStep('exploration')}
          />
        )}

        {currentStep === 'template' && (
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            setSelectedTemplate={setSelectedTemplate}
            content={generatedContent}
            onNext={() => setCurrentStep('preview')}
            onBack={() => setCurrentStep('selection')}
          />
        )}

        {currentStep === 'preview' && (
          <PresentationPreview
            content={generatedContent}
            template={selectedTemplate}
            onBack={() => setCurrentStep('template')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <p className="text-gray-400">
              © 2024 AI PPT Generator. Powered by Bloom AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StepIndicator({
  number,
  label,
  active,
  completed
}: {
  number: number;
  label: string;
  active: boolean;
  completed: boolean;
}) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
          active
            ? 'bg-blue-600 text-white ring-4 ring-blue-200'
            : completed
            ? 'bg-green-600 text-white'
            : 'bg-gray-200 text-gray-600'
        }`}
      >
        {completed ? <CheckCircle2 className="w-6 h-6" /> : number}
      </div>
      <span className={`text-sm mt-2 font-medium ${active ? 'text-blue-600' : 'text-gray-600'}`}>
        {label}
      </span>
    </div>
  );
}
