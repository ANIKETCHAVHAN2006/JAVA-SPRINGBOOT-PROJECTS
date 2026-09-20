import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

const QUICK_TAGS = ['Java', 'Spring Boot', 'React', 'MongoDB', 'Node.js', 'Python', 'Docker', 'AWS'];

export default function SearchBar({ searchQuery, setSearchQuery, onSearch, selectedTag, setSelectedTag }) {

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch(searchQuery);
    }
  };

  const handleTagClick = (tag) => {
    if (selectedTag === tag) {
      setSelectedTag('');
      onSearch('');
    } else {
      setSelectedTag(tag);
      setSearchQuery(tag);
      onSearch(tag);
    }
  };

  const handleClear = () => {
    setSearchQuery('');
    setSelectedTag('');
    onSearch('');
  };

  return (
    <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/60 rounded-2xl p-4 sm:p-6 mb-8 shadow-xl">
      <div className="relative flex flex-col sm:flex-row items-center gap-3">
        
        {/* Search Input Box */}
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-slate-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search by job title, description, or tech stack (e.g. Java, React, Developer)..."
            className="w-full pl-10 pr-10 py-3 bg-slate-900/90 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl text-slate-100 placeholder-slate-500 text-sm transition-all outline-none"
          />
          {searchQuery && (
            <button
              onClick={handleClear}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search Action Button */}
        <button
          onClick={() => onSearch(searchQuery)}
          className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl text-sm transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center space-x-2"
        >
          <Search className="w-4 h-4" />
          <span>Search</span>
        </button>

      </div>

      {/* Quick Skill Tags */}
      <div className="mt-4 flex items-center flex-wrap gap-2 pt-3 border-t border-slate-700/50">
        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 mr-2">
          <SlidersHorizontal className="w-3.5 h-3.5" /> Popular Skills:
        </span>
        {QUICK_TAGS.map((tag) => {
          const isSelected = selectedTag === tag || searchQuery.toLowerCase() === tag.toLowerCase();
          return (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                isSelected
                  ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/30'
                  : 'bg-slate-900/60 text-slate-300 border border-slate-700 hover:border-indigo-500/50 hover:text-indigo-300'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}
