import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { MatchResult, Profile } from "../types";

export const saveMatchResults = async (results: MatchResult[], profile: Profile) => {
  const matchRef = collection(db, "job_matches");

  const timestamp = new Date().toISOString();

  for (const result of results) {
    await addDoc(matchRef, {
      timestamp,
      profile,
      job: result.job,
      matchScore: result.matchScore,
      missingSkills: result.missingSkills,
      experienceGap: result.experienceGap,
      suggestions: result.suggestions,
      learningResources: result.learningResources,
      mentorSuggestions: result.mentorSuggestions
    });
  }
};

