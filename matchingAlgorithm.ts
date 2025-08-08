import { Job, Profile, MatchResult } from '../types';
import { getResourcesForSkills } from './learningResources';
import { generateMentorSuggestions } from './mentorSuggestions';

export function calculateMatchScore(job: Job, profile: Profile): MatchResult {
  let score = 0;
  
  // Skills match (60% of total score)
  const matchingSkills = job.skills.filter(skill => 
    profile.skills.some(profileSkill => 
      profileSkill.toLowerCase() === skill.toLowerCase()
    )
  );
  const skillScore = (matchingSkills.length / job.skills.length) * 60;
  score += skillScore;
  
  // Experience match (25% of total score)
  const experienceRatio = profile.experience / job.experience;
  const experienceScore = Math.min(25, experienceRatio * 25);
  score += experienceScore;
  
  // Title relevance (15% of total score)
  const titleWords = job.title.toLowerCase().split(' ');
  const profileTitleWords = profile.title.toLowerCase().split(' ');
  const titleMatchCount = titleWords.filter(word => 
    profileTitleWords.some(profileWord => profileWord.includes(word))
  ).length;
  const titleScore = (titleMatchCount / titleWords.length) * 15;
  score += titleScore;

  // Calculate missing skills
  const missingSkills = job.skills.filter(skill => 
    !profile.skills.some(profileSkill => 
      profileSkill.toLowerCase() === skill.toLowerCase()
    )
  );

  // Calculate experience gap
  const experienceGap = Math.max(0, job.experience - profile.experience);

  // Generate suggestions
  const suggestions: string[] = [];
  
  if (missingSkills.length > 0) {
    suggestions.push(`Focus on learning these key skills: ${missingSkills.join(', ')}`);
  }
  
  if (experienceGap > 0) {
    suggestions.push(`Gain ${experienceGap} more year${experienceGap > 1 ? 's' : ''} of experience or highlight relevant projects that demonstrate equivalent expertise`);
  }

  if (score < 70) {
    suggestions.push('Consider building a portfolio of projects that showcase your abilities in the required technologies');
  }

  // Get learning resources for ALL missing skills
  const learningResources = getResourcesForSkills(missingSkills);

  // Generate mentor suggestions based on the refined score
  const mentorSuggestions = generateMentorSuggestions(
    job,
    profile,
    Math.round(score),
    missingSkills,
    experienceGap
  );
  
  return {
    job,
    matchScore: Math.round(score),
    missingSkills,
    experienceGap,
    suggestions,
    learningResources,
    mentorSuggestions
  };
}