'use client';

import { useState } from 'react';
import { Download, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';

interface PresentationPreviewProps {
  content: any;
  template: string;
  onBack: () => void;
}

export default function PresentationPreview({ content, template, onBack }: PresentationPreviewProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [downloading, setDownloading] = useState(false);

  const slides = content?.slides || [];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const previousSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const downloadPresentation = async () => {
    setDownloading(true);
    try {
      const response = await fetch('/api/generate-ppt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content, template }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate PowerPoint');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `presentation-${Date.now()}.pptx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading presentation:', error);
      alert('Failed to download presentation. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Preview Your Presentation
            </h2>
            <p className="text-gray-600 mt-2">
              Review your slides and download as PowerPoint when ready
            </p>
          </div>
          <button
            onClick={downloadPresentation}
            disabled={downloading}
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {downloading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Download PPTX
              </>
            )}
          </button>
        </div>

        {/* Slide Preview */}
        <div className="mb-6">
          <div className="bg-gray-900 rounded-lg p-8 aspect-video flex items-center justify-center relative">
            {slides.length > 0 ? (
              <div className="bg-white w-full h-full rounded shadow-2xl p-12 overflow-auto">
                <div className="max-w-3xl mx-auto">
                  <h3 className="text-4xl font-bold text-gray-900 mb-6">
                    {slides[currentSlide]?.title}
                  </h3>
                  {slides[currentSlide]?.points && (
                    <ul className="space-y-4">
                      {slides[currentSlide].points.map((point: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-3 text-lg">
                          <span className="text-blue-600 font-bold">•</span>
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-gray-400">No slides to preview</p>
            )}

            {/* Navigation Arrows */}
            {slides.length > 1 && (
              <>
                <button
                  onClick={previousSlide}
                  disabled={currentSlide === 0}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>
                <button
                  onClick={nextSlide}
                  disabled={currentSlide === slides.length - 1}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-gray-900" />
                </button>
              </>
            )}
          </div>

          {/* Slide Counter */}
          {slides.length > 0 && (
            <div className="text-center mt-4">
              <p className="text-gray-600">
                Slide <span className="font-semibold">{currentSlide + 1}</span> of{' '}
                <span className="font-semibold">{slides.length}</span>
              </p>
            </div>
          )}
        </div>

        {/* Slide Thumbnails */}
        {slides.length > 1 && (
          <div className="mb-6">
            <div className="flex gap-3 overflow-x-auto pb-3">
              {slides.map((slide: any, index: number) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`flex-shrink-0 w-40 p-3 border-2 rounded-lg transition-all ${
                    currentSlide === index
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-video bg-white rounded mb-2 flex items-center justify-center p-2">
                    <p className="text-xs font-semibold text-gray-900 line-clamp-2 text-center">
                      {slide.title}
                    </p>
                  </div>
                  <p className="text-xs text-gray-600 text-center">
                    Slide {index + 1}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between gap-4">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
          >
            Back to Templates
          </button>
        </div>
      </div>
    </div>
  );
}
