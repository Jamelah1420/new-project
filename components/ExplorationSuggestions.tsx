'use client';

import { Lightbulb, Check } from 'lucide-react';

interface Exploration {
  id: string;
  title: string;
  description: string;
  type: string;
}

interface ExplorationSuggestionsProps {
  explorations: Exploration[];
  selectedExplorations: string[];
  setSelectedExplorations: (ids: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ExplorationSuggestions({
  explorations,
  selectedExplorations,
  setSelectedExplorations,
  onNext,
  onBack,
}: ExplorationSuggestionsProps) {
  const toggleExploration = (id: string) => {
    if (selectedExplorations.includes(id)) {
      setSelectedExplorations(selectedExplorations.filter((eid) => eid !== id));
    } else {
      setSelectedExplorations([...selectedExplorations, id]);
    }
  };

  const typeColors: Record<string, string> = {
    'problem-analysis': 'bg-red-100 text-red-700 border-red-200',
    'key-findings': 'bg-blue-100 text-blue-700 border-blue-200',
    'comparison': 'bg-purple-100 text-purple-700 border-purple-200',
    'framework': 'bg-green-100 text-green-700 border-green-200',
    'trends': 'bg-orange-100 text-orange-700 border-orange-200',
    'solution': 'bg-teal-100 text-teal-700 border-teal-200',
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Exploration Directions
          </h2>
          <p className="text-gray-600">
            We've analyzed your input and identified meaningful ways to explore this topic.
            Select the angles you'd like to include in your presentation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {explorations.map((exploration) => {
            const isSelected = selectedExplorations.includes(exploration.id);
            return (
              <button
                key={exploration.id}
                onClick={() => toggleExploration(exploration.id)}
                className={`text-left p-6 rounded-xl border-2 transition-all ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Lightbulb className={`w-5 h-5 ${isSelected ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span
                      className={`text-xs px-2 py-1 rounded-full border ${
                        typeColors[exploration.type] || 'bg-gray-100 text-gray-700 border-gray-200'
                      }`}
                    >
                      {exploration.type.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-blue-600 border-blue-600'
                        : 'border-gray-300'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 text-white" />}
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {exploration.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {exploration.description}
                </p>
              </button>
            );
          })}
        </div>

        {selectedExplorations.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">{selectedExplorations.length}</span> exploration
              {selectedExplorations.length !== 1 ? 's' : ''} selected
            </p>
          </div>
        )}

        <div className="flex justify-between gap-4">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
          >
            Back
          </button>
          <button
            onClick={onNext}
            disabled={selectedExplorations.length === 0}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Continue with Selected
          </button>
        </div>
      </div>
    </div>
  );
}
