import React, { useState } from 'react';
import { Briefcase } from 'lucide-react';
import { Job, Profile, MatchResult } from './types';
import { JobCard } from './components/JobCard';
import { ProfileForm } from './components/ProfileForm';
import { calculateMatchScore } from './utils/matchingAlgorithm';
import { sampleJobs } from './data';
import { saveMatchResults } from './utils/firebaseHelpers';


function App() {
  const [matchResults, setMatchResults] = useState<MatchResult[]>([]);
  const [showForm, setShowForm] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

const handleProfileSubmit = async (profile: Profile) => {
  const results = sampleJobs.map(job => calculateMatchScore(job, profile));
  results.sort((a, b) => b.matchScore - a.matchScore);
  setMatchResults(results);
  setShowForm(false);

  // Save to Firebase
  try {
    await saveMatchResults(results, profile);
    console.log("Match results saved to Firebase");
  } catch (error) {
    console.error("Error saving results to Firebase", error);
  }
};


  const filteredResults = matchResults.filter((result) =>
    result.job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    result.job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <header className="glass-header shadow-lg sticky top-0 z-10 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-2 rounded-lg shadow-lg">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <h1 className="ml-4 text-3xl font-bold text-white">
              AI Talent Match
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {showForm ? (
          <div className="max-w-2xl mx-auto">
            <div className="glass-card rounded-2xl shadow-xl p-8 border border-gray-700">
              <h2 className="text-3xl font-bold mb-8 text-white">
                Create Your Profile
              </h2>
              <ProfileForm onSubmit={handleProfileSubmit} />
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
              <h2 className="text-3xl font-bold text-white">
                Matching Jobs ({filteredResults.length})
              </h2>
              <button
                onClick={() => setShowForm(true)}
                className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Update Profile
              </button>
            </div>

            {/* 🔍 Search Bar */}
            <div className="mb-8">
              <input
                type="text"
                placeholder="Search jobs by title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-1/2 px-4 py-3 rounded-xl border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* 🗂 Filtered Job Cards */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredResults.map((result) => (
                <JobCard 
                  key={result.job.id} 
                  job={result.job} 
                  matchScore={result.matchScore}
                  missingSkills={result.missingSkills}
                  experienceGap={result.experienceGap}
                  suggestions={result.suggestions}
                  learningResources={result.learningResources}
                  mentorSuggestions={result.mentorSuggestions}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
