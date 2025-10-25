'use client';

import CircularCategoryCarousel from '@/app/components/main/CircularCategoryCarousel';

export default function CircularTestPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Circular Category Carousel</h1>
        <p className="text-center mb-12 text-gray-600">Categories automatically scroll from right to left in a continuous loop</p>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <CircularCategoryCarousel />
        </div>
        
        <div className="mt-12 text-center">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">How it works:</h2>
          <ul className="text-gray-600 max-w-2xl mx-auto text-left list-disc pl-6 space-y-2">
            <li>Categories automatically scroll from right to left every 3 seconds</li>
            <li>Hover over the carousel to pause the auto-scroll</li>
            <li>When the last category reaches the left, it seamlessly loops back to the beginning</li>
            <li>Each category is displayed in a circular container with a border</li>
          </ul>
        </div>
      </div>
    </div>
  );
}