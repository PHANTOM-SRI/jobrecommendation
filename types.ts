export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  skills: string[];
  experience: number;
  salary: string;
}

export interface Profile {
  name: string;
  title: string;
  skills: string[];
  experience: number;
  bio: string;
}

export interface VideoResource {
  skill: string;
  title: string;
  url: string;
  platform: string;
}

export interface MentorSuggestion {
  title: string;
  description: string;
  actionItems: string[];
  priority: 'high' | 'medium' | 'low';
}

export interface MatchResult {
  job: Job;
  matchScore: number;
  missingSkills: string[];
  experienceGap: number;
  suggestions: string[];
  learningResources: VideoResource[];
  mentorSuggestions: MentorSuggestion[];
}