import React, { useState } from 'react';
import { Plus, X, Send, Sparkles, AlertCircle, CheckCircle2, ArrowLeft, Code2 } from 'lucide-react';
import JobCard from './JobCard';

const POPULAR_SKILLS = ['Java', 'Spring Boot', 'MongoDB', 'React', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Docker', 'AWS', 'Microservices', 'REST API', 'Git'];

export default function CreatePost({ onSubmit, onCancel }) {
  const [profile, setProfile] = useState('');
  const [exp, setExp] = useState(1);
  const [desc, setDesc] = useState('');
  const [techs, setTechs] = useState([]);
  const [tagInput, setTagInput] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleAddTag = (tagToAdd) => {
    const trimmed = tagToAdd.trim();
    if (trimmed && !techs.includes(trimmed)) {
      setTechs([...techs, trimmed]);
      setTagInput('');
    }
  };

  const handleTagInputKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag(tagInput);
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTechs(techs.filter(t => t !== tagToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!profile.trim()) {
      setErrorMessage('Job Profile / Title is required');
      return;
    }

    if (!desc.trim()) {
      setErrorMessage('Job Description is required');
      return;
    }

    if (techs.length === 0) {
      setErrorMessage('Please add at least one required skill/technology');
      return;
    }

    const payload = {
      profile: profile.trim(),
      exp: parseInt(exp, 10) || 0,
      desc: desc.trim(),
      techs: techs
    };

    setSubmitting(true);

    try {
      await onSubmit(payload);
      setSuccessMessage('Job post published successfully!');
      setProfile('');
      setExp(1);
      setDesc('');
      setTechs([]);
      
      setTimeout(() => {
        onCancel();
      }, 1200);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to publish job post. Make sure backend is running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <button
            onClick={onCancel}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Job Board</span>
          </button>
          <h2 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2">
            <span>Post a New Job Opportunity</span>
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Publish job openings directly to your MongoDB database & developer pool.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Container */}
        <div className="lg:col-span-7 bg-slate-800/80 border border-slate-700/70 rounded-2xl p-6 sm:p-8 shadow-xl">
          
          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-rose-950/40 border border-rose-800/60 text-rose-300 text-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-sm flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Job Profile / Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Job Profile / Title <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={profile}
                onChange={(e) => setProfile(e.target.value)}
                placeholder="e.g. Senior Java Developer, Frontend React Engineer"
                className="w-full px-4 py-3 bg-slate-900/90 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl text-slate-100 placeholder-slate-500 text-sm transition-all outline-none"
              />
            </div>

            {/* Experience Required */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Required Experience (Years) <span className="text-rose-400">*</span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={exp}
                  onChange={(e) => setExp(e.target.value)}
                  className="w-32 px-4 py-3 bg-slate-900/90 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl text-slate-100 text-sm transition-all outline-none"
                />
                <span className="text-sm text-slate-400">
                  {parseInt(exp, 10) === 0 ? 'Freshers Allowed' : `${exp} ${parseInt(exp, 10) === 1 ? 'Year' : 'Years'} of relevant experience`}
                </span>
              </div>
            </div>

            {/* Job Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Job Description <span className="text-rose-400">*</span>
              </label>
              <textarea
                rows="4"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Describe key responsibilities, requirements, and benefits..."
                className="w-full px-4 py-3 bg-slate-900/90 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl text-slate-100 placeholder-slate-500 text-sm transition-all outline-none resize-none"
              />
            </div>

            {/* Skills & Technologies */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Required Tech Stack / Skills <span className="text-rose-400">*</span>
              </label>
              
              <div className="flex items-center gap-2 mb-3">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagInputKeyDown}
                  placeholder="Type skill & press Enter (e.g. Java)..."
                  className="flex-1 px-4 py-2.5 bg-slate-900/90 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl text-slate-100 placeholder-slate-500 text-sm transition-all outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleAddTag(tagInput)}
                  className="px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold rounded-xl transition-all flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>

              {/* Selected Skill Tags */}
              {techs.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4 p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                  {techs.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-rose-400 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Quick Preset Buttons */}
              <div className="pt-2">
                <p className="text-xs text-slate-400 mb-2 flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-cyan-400" /> Click to quickly add skills:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_SKILLS.map((skill) => {
                    const isAdded = techs.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => !isAdded && handleAddTag(skill)}
                        disabled={isAdded}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          isAdded
                            ? 'bg-slate-800 text-slate-500 opacity-50 cursor-not-allowed'
                            : 'bg-slate-900 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
                        }`}
                      >
                        {isAdded ? `✓ ${skill}` : `+ ${skill}`}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Form Action Buttons */}
            <div className="pt-4 border-t border-slate-700/60 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={onCancel}
                className="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm font-medium rounded-xl transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center space-x-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/25 disabled:opacity-50"
              >
                {submitting ? (
                  <span>Publishing...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Publish Job Listing</span>
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

        {/* Live Card Preview */}
        <div className="lg:col-span-5">
          <div className="sticky top-24">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" /> Live Listing Preview
            </h3>
            <JobCard
              post={{
                profile: profile || 'Job Role Title',
                desc: desc || 'Job description will be previewed here as you type...',
                exp: parseInt(exp, 10) || 0,
                techs: techs.length > 0 ? techs : ['Java', 'Spring Boot']
              }}
            />
            <p className="text-xs text-slate-500 mt-3 text-center">
              This is how your listing will appear to job seekers on the board.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
