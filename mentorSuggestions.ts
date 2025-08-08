import { Job, Profile, MentorSuggestion } from '../types';

export function generateMentorSuggestions(
  job: Job,
  profile: Profile,
  matchScore: number,
  missingSkills: string[],
  experienceGap: number
): MentorSuggestion[] {
  const suggestions: MentorSuggestion[] = [];

  // Career Transition Guidance
  if (job.title.toLowerCase() !== profile.title.toLowerCase()) {
    suggestions.push({
      title: 'Career Transition Strategy',
      description: 'Plan your transition into this new role with targeted steps',
      actionItems: [
        'Create a transition timeline with specific milestones',
        'Identify transferable skills from your current role',
        'Network with professionals in your target role',
        'Join relevant professional communities and forums'
      ],
      priority: 'high'
    });
  }

  // Technical Skills Development
  if (missingSkills.length > 0) {
    suggestions.push({
      title: 'Technical Skills Development Plan',
      description: `Focus on acquiring these key skills: ${missingSkills.join(', ')}`,
      actionItems: [
        'Start with foundational concepts before advanced topics',
        'Build practice projects using these technologies',
        'Contribute to open-source projects using these skills',
        'Document your learning journey in a technical blog'
      ],
      priority: missingSkills.length > 2 ? 'high' : 'medium'
    });
  }

  // Experience Building
  if (experienceGap > 0) {
    suggestions.push({
      title: 'Experience Building Strategy',
      description: `Bridge the ${experienceGap} year${experienceGap > 1 ? 's' : ''} experience gap`,
      actionItems: [
        'Take on additional responsibilities in your current role',
        'Lead or contribute to side projects',
        'Volunteer for technical projects in non-profits',
        'Document project outcomes and metrics for your portfolio'
      ],
      priority: experienceGap > 2 ? 'high' : 'medium'
    });
  }

  // Portfolio Development
  if (matchScore < 70) {
    suggestions.push({
      title: 'Portfolio Enhancement',
      description: 'Strengthen your portfolio to demonstrate practical expertise',
      actionItems: [
        'Create projects that solve real business problems',
        'Include detailed documentation and technical write-ups',
        'Add metrics and impact statements to project descriptions',
        'Showcase your problem-solving process'
      ],
      priority: 'medium'
    });
  }

  // Interview Preparation
  if (matchScore > 60) {
    suggestions.push({
      title: 'Interview Preparation Guide',
      description: 'Prepare for technical and behavioral interviews',
      actionItems: [
        'Practice coding challenges in required technologies',
        'Prepare STAR method responses for behavioral questions',
        'Research company culture and values',
        'Prepare questions about team and projects'
      ],
      priority: matchScore > 80 ? 'high' : 'medium'
    });
  }

  return suggestions;
}