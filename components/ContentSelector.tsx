'use client';

import { useState } from 'react';
import { FileText, Loader2 } from 'lucide-react';

interface Exploration {
  id: string;
  title: string;
  description: string;
  type: string;
}

interface ContentSelectorProps {
  explorations: Exploration[];
  onNext: (content: any) => void;
  onBack: () => void;
}

export default function ContentSelector({ explorations, onNext, onBack }: ContentSelectorProps) {
  const [loading, setLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<any>(null);

  const generateContent = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ explorations }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate content');
      }

      const data = await response.json();
      setGeneratedContent(data.content);
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Failed to generate content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    if (generatedContent) {
      onNext(generatedContent);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Generate Content Structure
        </h2>
        <p className="text-gray-600 mb-8">
          Based on your selected exploration directions, we'll generate a logical content structure
          for your presentation. This includes key points, supporting details, and a suggested flow.
        </p>

        {!generatedContent ? (
          <div>
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Selected Explorations:</h3>
              <ul className="space-y-2">
                {explorations.map((exploration) => (
                  <li key={exploration.id} className="flex items-start gap-2">
                    <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">{exploration.title}</p>
                      <p className="text-sm text-gray-600">{exploration.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={generateContent}
              disabled={loading}
              className="w-full py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating Content Structure...
                </>
              ) : (
                'Generate Content Structure'
              )}
            </button>
          </div>
        ) : (
          <div>
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Generated Structure:</h3>
              <div className="space-y-6">
                {generatedContent.slides?.map((slide: any, index: number) => (
                  <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center flex-shrink-0 font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-2">{slide.title}</h4>
                        {slide.points && (
                          <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                            {slide.points.map((point: string, idx: number) => (
                              <li key={idx}>{point}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-800">
                <span className="font-semibold">{generatedContent.slides?.length || 0}</span> slides
                generated. You can customize the template in the next step.
              </p>
            </div>
          </div>
        )}

        <div className="flex justify-between gap-4 mt-6">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
          >
            Back
          </button>
          {generatedContent && (
            <button
              onClick={handleContinue}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue to Templates
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
