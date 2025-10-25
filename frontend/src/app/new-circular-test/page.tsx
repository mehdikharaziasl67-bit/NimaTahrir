'use client';

import CircularCategoryCarousel from '@/app/components/main/CircularCategoryCarousel';

export default function NewCircularTestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4 text-gray-800">Circular Category Showcase</h1>
        <p className="text-center mb-12 text-gray-600 text-lg">Smooth infinite scrolling carousel with circular category items</p>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700 text-center">Featured Categories</h2>
          <CircularCategoryCarousel />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Automatic Scrolling</h3>
            <p className="text-gray-600">Categories automatically scroll from right to left every 3 seconds for continuous viewing.</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Infinite Loop</h3>
            <p className="text-gray-600">When the last category reaches the left, it seamlessly loops back to the beginning.</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Hover Pause</h3>
            <p className="text-gray-600">Hover over the carousel to pause the auto-scroll and view categories at your own pace.</p>
          </div>
        </div>
      </div>
    </div>
  );
}