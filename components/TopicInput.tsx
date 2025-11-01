'use client';

import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

interface TopicInputProps {
  topic: string;
  setTopic: (topic: string) => void;
  onNext: (explorationData: any[]) => void;
  onBack: () => void;
}

export default function TopicInput({ topic, setTopic, onNext, onBack }: TopicInputProps) {
  const [loading, setLoading] = useState(false);

  const analyzeTopic = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/analyze-topic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze topic');
      }

      const data = await response.json();
      onNext(data.explorations);
    } catch (error) {
      console.error('Error analyzing topic:', error);
      alert('Failed to analyze topic. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const exampleTopics = [
    'Climate Change and Renewable Energy',
    'Digital Marketing Strategies for 2024',
    'The Future of Artificial Intelligence',
    'Remote Work Best Practices',
    'Sustainable Business Models',
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">What's Your Topic?</h2>
        <p className="text-gray-600 mb-8">
          Tell us what you want to create a presentation about. Our AI will understand your topic
          and suggest meaningful ways to explore it.
        </p>

        <div className="mb-6">
          <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
            Enter your topic or subject
          </label>
          <textarea
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., The impact of AI on healthcare, Q4 sales analysis, Introduction to quantum computing..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={4}
          />
        </div>

        <div className="mb-8">
          <p className="text-sm font-medium text-gray-700 mb-3">Try these examples:</p>
          <div className="flex flex-wrap gap-2">
            {exampleTopics.map((example, index) => (
              <button
                key={index}
                onClick={() => setTopic(example)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
          >
            Back
          </button>
          <button
            onClick={analyzeTopic}
            disabled={!topic.trim() || loading}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze Topic
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
