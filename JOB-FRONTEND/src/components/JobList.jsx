import React from 'react';
import JobCard from './JobCard';
import { AlertCircle, RefreshCw, Briefcase, PlusCircle } from 'lucide-react';

export default function JobList({ posts, loading, error, onRetry, onSelectTag, onNavigateCreate }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="bg-slate-800/50 border border-slate-700/40 rounded-2xl p-6 animate-pulse">
            <div className="flex justify-between items-start mb-4">
              <div className="h-6 bg-slate-700 rounded w-2/3"></div>
              <div className="h-6 bg-slate-700 rounded-full w-20"></div>
            </div>
            <div className="h-4 bg-slate-700/60 rounded w-full mb-2"></div>
            <div className="h-4 bg-slate-700/60 rounded w-5/6 mb-6"></div>
            <div className="flex gap-2 mb-4">
              <div className="h-6 bg-slate-700/80 rounded w-16"></div>
              <div className="h-6 bg-slate-700/80 rounded w-20"></div>
              <div className="h-6 bg-slate-700/80 rounded w-14"></div>
            </div>
            <div className="h-8 bg-slate-700/40 rounded w-full mt-4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-950/30 border border-rose-800/50 rounded-2xl p-8 text-center max-w-xl mx-auto my-12">
        <div className="w-12 h-12 rounded-full bg-rose-900/50 flex items-center justify-center mx-auto mb-4 text-rose-400">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-rose-200 mb-2">Unable to connect to Spring Boot server</h3>
        <p className="text-sm text-rose-300/80 mb-6 leading-relaxed">
          {error}
        </p>
        <button
          onClick={onRetry}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium rounded-xl transition-all shadow-lg shadow-rose-600/20"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retry Connection</span>
        </button>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-12 text-center max-w-md mx-auto my-8">
        <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-400">
          <Briefcase className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-bold text-slate-200 mb-2">No job listings found</h3>
        <p className="text-sm text-slate-400 mb-6">
          Try changing your search keywords or be the first to create a new job post!
        </p>
        <button
          onClick={onNavigateCreate}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-xl transition-all shadow-lg shadow-indigo-600/20"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Job</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post, index) => (
        <JobCard key={index} post={post} onSelectTag={onSelectTag} />
      ))}
    </div>
  );
}
