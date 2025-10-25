'use client';

import CategoryShowcase from '@/app/components/main/CategoryShowcase';

export default function BidirectionalCarouselPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-4 text-gray-800">Bidirectional Category Carousel</h1>
        <p className="text-center mb-12 text-gray-600">Categories automatically scroll 7 at a time, reversing direction at the ends</p>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700 text-center">Featured Categories</h2>
          <CategoryShowcase />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">7 Items at a Time</h3>
            <p className="text-gray-600">Displays exactly 7 circular category items in the visible area for optimal viewing.</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Bidirectional Scrolling</h3>
            <p className="text-gray-600">Automatically scrolls left until reaching the end, then reverses direction and scrolls right.</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Hover Pause</h3>
            <p className="text-gray-600">Hover over the carousel to pause the auto-scroll and examine categories at your own pace.</p>
          </div>
        </div>
        
        <div className="mt-12 bg-blue-50 rounded-xl p-6 border border-blue-100">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">How It Works</h3>
          <ul className="text-blue-700 list-disc pl-5 space-y-1">
            <li>Carousel automatically scrolls 7 categories at a time every 3 seconds</li>
            <li>When the last category reaches the left view, scrolling reverses to the right</li>
            <li>When the first category reaches the right view, scrolling reverses to the left</li>
            <li>Direction indicator shows current scrolling direction</li>
          </ul>
        </div>
      </div>
    </div>
  );
}