"use client";

export default function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse ${className}`}>
      {/* Image */}
      <div className="w-full h-56 bg-gray-200"></div>
      
      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <div className="h-6 bg-gray-200 rounded mb-3"></div>
        
        {/* Rating */}
        <div className="flex gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-4 h-4 bg-gray-200 rounded-full"></div>
          ))}
        </div>
        
        {/* Price */}
        <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
        
        {/* Stock */}
        <div className="h-4 bg-gray-200 rounded mb-4 w-1/2"></div>
        
        {/* Button */}
        <div className="h-10 bg-gray-200 rounded-lg"></div>
      </div>
    </div>
  );
}