// components/SearchBox.tsx
'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

export default function SearchBox() {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("جستجو:", query);
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-md mx-auto">
      <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
        <Search className="w-5 h-5" />
      </span>

      <input
        type="text"
        placeholder="جستجو در فروشگاه..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
      />
    </form>
  );
}
