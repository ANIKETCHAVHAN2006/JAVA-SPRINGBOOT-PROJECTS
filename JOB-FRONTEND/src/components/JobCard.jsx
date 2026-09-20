import React from 'react';
import { Briefcase, Clock, Code2, ArrowUpRight, Award } from 'lucide-react';

export default function JobCard({ post, onSelectTag }) {
  const { profile, desc, exp, techs } = post;

  return (
    <div className="group relative bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 hover:border-indigo-500/50 rounded-2xl p-6 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between overflow-hidden">
      
      {/* Decorative gradient highlight on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        {/* Header: Title & Experience Badge */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-400 transition-colors line-clamp-2">
              {profile || 'Software Developer'}
            </h3>
            <span className="text-xs text-slate-400 flex items-center gap-1 mt-1">
              <Briefcase className="w-3.5 h-3.5 text-indigo-400" /> Full-Time Role
            </span>
          </div>

          <div className="flex-shrink-0 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Award className="w-3.5 h-3.5 mr-1" />
            {exp === 0 ? 'Fresher' : `${exp} ${exp === 1 ? 'Year' : 'Years'} Exp`}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-300 mb-6 line-clamp-3 leading-relaxed">
          {desc || 'No detailed description provided for this job listing.'}
        </p>
      </div>

      {/* Footer: Tech Stack Badges & Action */}
      <div>
        {/* Tech Stack Tags */}
        {techs && techs.length > 0 && (
          <div className="mb-5">
            <div className="flex items-center text-xs font-medium text-slate-400 mb-2 gap-1">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" /> Required Tech:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {techs.map((tech, index) => (
                <button
                  key={index}
                  onClick={() => onSelectTag && onSelectTag(tech)}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-900/80 text-cyan-300 border border-cyan-500/20 hover:border-cyan-400/50 hover:bg-slate-900 transition-all cursor-pointer"
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Card Action Bar */}
        <div className="pt-4 border-t border-slate-700/50 flex items-center justify-between">
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Recently posted
          </span>
          
          <button className="inline-flex items-center space-x-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group/btn">
            <span>Apply Now</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>

    </div>
  );
}
