'use client';

import { Check } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  preview: string;
}

interface TemplateSelectorProps {
  selectedTemplate: string;
  setSelectedTemplate: (id: string) => void;
  content: any;
  onNext: () => void;
  onBack: () => void;
}

const templates: Template[] = [
  {
    id: 'professional',
    name: 'Professional Blue',
    description: 'Clean and corporate design perfect for business presentations',
    primaryColor: '#1E40AF',
    secondaryColor: '#3B82F6',
    preview: 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)',
  },
  {
    id: 'modern',
    name: 'Modern Purple',
    description: 'Contemporary design with vibrant colors for creative projects',
    primaryColor: '#7C3AED',
    secondaryColor: '#A78BFA',
    preview: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
  },
  {
    id: 'minimal',
    name: 'Minimal Gray',
    description: 'Simple and elegant design focusing on content',
    primaryColor: '#374151',
    secondaryColor: '#6B7280',
    preview: 'linear-gradient(135deg, #374151 0%, #6B7280 100%)',
  },
  {
    id: 'vibrant',
    name: 'Vibrant Orange',
    description: 'Energetic and bold design for impactful presentations',
    primaryColor: '#EA580C',
    secondaryColor: '#FB923C',
    preview: 'linear-gradient(135deg, #EA580C 0%, #FB923C 100%)',
  },
  {
    id: 'nature',
    name: 'Nature Green',
    description: 'Fresh and natural design for environmental or wellness topics',
    primaryColor: '#047857',
    secondaryColor: '#10B981',
    preview: 'linear-gradient(135deg, #047857 0%, #10B981 100%)',
  },
  {
    id: 'elegant',
    name: 'Elegant Navy',
    description: 'Sophisticated design for formal presentations',
    primaryColor: '#1E3A8A',
    secondaryColor: '#60A5FA',
    preview: 'linear-gradient(135deg, #1E3A8A 0%, #60A5FA 100%)',
  },
];

export default function TemplateSelector({
  selectedTemplate,
  setSelectedTemplate,
  content,
  onNext,
  onBack,
}: TemplateSelectorProps) {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Choose Your Template
        </h2>
        <p className="text-gray-600 mb-8">
          Select a design template for your presentation. Each template includes a color scheme
          and layout optimized for professional presentations.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {templates.map((template) => {
            const isSelected = selectedTemplate === template.id;
            return (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`text-left rounded-xl border-2 transition-all overflow-hidden ${
                  isSelected
                    ? 'border-blue-600 shadow-lg'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow'
                }`}
              >
                <div
                  className="h-32 relative"
                  style={{ background: template.preview }}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-blue-600" />
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4">
                    <div className="text-white font-semibold text-sm">
                      Sample Slide
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {template.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {template.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {selectedTemplate && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">
                {templates.find(t => t.id === selectedTemplate)?.name}
              </span>{' '}
              template selected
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
            disabled={!selectedTemplate}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Preview & Export
          </button>
        </div>
      </div>
    </div>
  );
}
