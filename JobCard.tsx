import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  Briefcase,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  PlayCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Job, VideoResource, MentorSuggestion } from '../types';

interface JobCardProps {
  job: Job;
  matchScore?: number;
  missingSkills?: string[];
  experienceGap?: number;
  suggestions?: string[];
  learningResources?: VideoResource[];
  mentorSuggestions?: MentorSuggestion[];
}

export function JobCard({
  job,
  matchScore,
  missingSkills = [],
  experienceGap = 0,
  suggestions = [],
  learningResources = [],
  mentorSuggestions = [],
}: JobCardProps) {
  const [showMentors, setShowMentors] = useState(true);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [showResources, setShowResources] = useState(true);

  return (
    <div className="glass-card rounded-2xl shadow-xl p-8 border border-gray-700 hover:shadow-2xl transition-all duration-500">
      {matchScore !== undefined && (
        <div className="flex justify-end mb-4">
          <span
            className={`text-sm font-semibold px-5 py-2 rounded-xl shadow-lg ${
              matchScore >= 80
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                : matchScore >= 60
                ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white'
                : 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
            }`}
          >
            {matchScore}% Match
          </span>
        </div>
      )}

      <h3 className="text-2xl font-bold text-white mb-4 leading-tight">{job.title}</h3>

      {experienceGap > 0 && (
        <div className="mt-2 mb-4 text-sm text-red-400">
          You are <span className="font-semibold">{experienceGap} year(s)</span> short on experience.
        </div>
      )}

      <div className="space-y-4 mb-6">
        <div className="flex items-center text-gray-300">
          <div className="bg-gray-800 p-2 rounded-lg mr-3">
            <Building2 className="w-5 h-5 text-blue-400" />
          </div>
          <span className="font-medium">{job.company}</span>
        </div>
        <div className="flex items-center text-gray-300">
          <div className="bg-gray-800 p-2 rounded-lg mr-3">
            <MapPin className="w-5 h-5 text-blue-400" />
          </div>
          <span>{job.location}</span>
        </div>
        <div className="flex items-center text-gray-300">
          <div className="bg-gray-800 p-2 rounded-lg mr-3">
            <Briefcase className="w-5 h-5 text-blue-400" />
          </div>
          <span>{job.experience}+ years experience</span>
        </div>
        <div className="flex items-center text-gray-300">
          <div className="bg-gray-800 p-2 rounded-lg mr-3">
            <DollarSign className="w-5 h-5 text-blue-400" />
          </div>
          <span className="font-medium">{job.salary}</span>
        </div>
      </div>

      <p className="text-gray-400 mb-6 leading-relaxed">{job.description}</p>

      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wider">Required Skills</h4>
        <div className="flex flex-wrap gap-2">
          {job.skills.map((skill) => (
            <span
              key={skill}
              title={`Learn more about ${skill}`}
              className={`text-sm px-4 py-2 rounded-xl shadow-md transition-all duration-300 ${
                missingSkills.includes(skill)
                  ? 'bg-red-900/30 text-red-300 border border-red-700/30'
                  : 'bg-blue-900/30 text-blue-300 border border-blue-700/30'
              }`}
            >
              {skill}
              {missingSkills.includes(skill) ? (
                <AlertCircle className="inline w-4 h-4 ml-1.5 relative -top-px" />
              ) : (
                <CheckCircle2 className="inline w-4 h-4 ml-1.5 relative -top-px" />
              )}
            </span>
          ))}
        </div>
      </div>

      {mentorSuggestions.length > 0 && (
        <div className="mt-8">
          <button
            onClick={() => setShowMentors(!showMentors)}
            className="flex items-center text-purple-300 mb-4 hover:text-purple-200 transition-all"
          >
            <Lightbulb className="w-5 h-5 mr-2" /> Mentor Suggestions
            {showMentors ? <ChevronUp className="ml-2 w-4 h-4" /> : <ChevronDown className="ml-2 w-4 h-4" />}
          </button>
          {showMentors && (
            <div className="p-6 bg-purple-900/20 rounded-2xl border border-purple-700/30">
              {mentorSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="glass-card p-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-700/30 mb-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="text-base font-semibold text-purple-300">{suggestion.title}</h5>
                    <span
                      className={`text-xs font-medium px-4 py-1.5 rounded-xl shadow-md ${
                        suggestion.priority === 'high'
                          ? 'bg-red-900/50 text-red-300 border border-red-700/30'
                          : suggestion.priority === 'medium'
                          ? 'bg-yellow-900/50 text-yellow-300 border border-yellow-700/30'
                          : 'bg-green-900/50 text-green-300 border border-green-700/30'
                      }`}
                    >
                      {suggestion.priority} priority
                    </span>
                  </div>
                  <p className="text-sm text-purple-200 mb-3 leading-relaxed">{suggestion.description}</p>
                  <ul className="list-none space-y-2">
                    {suggestion.actionItems.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-sm text-purple-300 flex items-start">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="mt-8">
          <button
            onClick={() => setShowSuggestions(!showSuggestions)}
            className="flex items-center text-blue-300 mb-4 hover:text-blue-200 transition-all"
          >
            <span className="uppercase tracking-wider font-semibold text-sm">Suggestions to Improve</span>
            {showSuggestions ? <ChevronUp className="ml-2 w-4 h-4" /> : <ChevronDown className="ml-2 w-4 h-4" />}
          </button>
          {showSuggestions && (
            <div className="p-6 bg-blue-900/20 rounded-2xl border border-blue-700/30">
              <ul className="list-none space-y-2">
                {suggestions.map((suggestion, index) => (
                  <li key={index} className="text-sm text-blue-300 flex items-start">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 mr-2"></span>
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {learningResources.length > 0 && (
        <div className="mt-8">
          <button
            onClick={() => setShowResources(!showResources)}
            className="flex items-center text-green-300 mb-4 hover:text-green-200 transition-all"
          >
            <PlayCircle className="w-5 h-5 mr-2 text-green-400" /> Learning Resources
            {showResources ? <ChevronUp className="ml-2 w-4 h-4" /> : <ChevronDown className="ml-2 w-4 h-4" />}
          </button>
          {showResources && (
            <div className="p-6 bg-green-900/20 rounded-2xl border border-green-700/30">
              <div className="space-y-3">
                {learningResources.map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card block p-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 group border border-green-700/30"
                  >
                    <div className="text-sm font-semibold text-green-300 group-hover:text-green-200">{resource.title}</div>
                    <div className="text-xs text-green-400 mt-1.5 flex items-center">
                      <span className="font-medium">{resource.platform}</span>
                      <span className="mx-2">•</span>
                      <span>Learn {resource.skill}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
