import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import JobList from './components/JobList';
import CreatePost from './components/CreatePost';
import { getAllPosts, searchPosts, createPost } from './services/api';
import { Sparkles, Server, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('browse');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  const fetchAllJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllPosts();
      setPosts(data || []);
    } catch (err) {
      setError(
        'Failed to connect to backend server at http://localhost:8080. Ensure Spring Boot is running.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllJobs();
  }, [fetchAllJobs]);

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const data = await searchPosts(query);
      setPosts(data || []);
    } catch (err) {
      setError('Error searching job listings. Make sure the Spring Boot backend is active.');
    } finally {
      setLoading(false);
    }
  };

  const handleTagSelectFromCard = (tag) => {
    setSelectedTag(tag);
    setSearchQuery(tag);
    setActiveTab('browse');
    handleSearch(tag);
  };

  const handleCreateSubmit = async (newPost) => {
    await createPost(newPost);
    showToast(`Successfully published job listing "${newPost.profile}"`);
    await fetchAllJobs();
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header & Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalJobs={posts.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'browse' ? (
          <div>
            {/* Hero / Welcome Banner */}
            <div className="relative mb-8 p-8 rounded-3xl bg-gradient-to-r from-indigo-900/60 via-slate-800/80 to-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
              <div className="relative z-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold mb-4">
                  <Sparkles className="w-3.5 h-3.5" /> Spring Boot + MongoDB Backend Connected
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                  Discover Your Next Career Move
                </h1>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Browse open developer roles, filter by skills and experience level, or add new job openings directly to your collection.
                </p>
              </div>
              {/* Background Glow */}
              <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* Search & Filter Bar */}
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearch={handleSearch}
              selectedTag={selectedTag}
              setSelectedTag={setSelectedTag}
            />

            {/* Job Grid / List */}
            <JobList
              posts={posts}
              loading={loading}
              error={error}
              onRetry={fetchAllJobs}
              onSelectTag={handleTagSelectFromCard}
              onNavigateCreate={() => setActiveTab('create')}
            />
          </div>
        ) : (
          <CreatePost
            onSubmit={handleCreateSubmit}
            onCancel={() => setActiveTab('browse')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-indigo-400" />
            <span>JobListing React Frontend | Spring Boot 3.x Backend</span>
          </div>
          <p>© {new Date().getFullYear()} JobListing Application. Built with React & Vite.</p>
        </div>
      </footer>

    </div>
  );
}
