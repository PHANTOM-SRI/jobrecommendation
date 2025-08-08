import React, { useState } from 'react';
import { Profile } from '../types';
import { readAsText } from '../lib/readAsText';
import { getStorage, ref, uploadBytes } from 'firebase/storage';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { app } from '../firebase';
import { v4 as uuidv4 } from 'uuid';

interface ProfileFormProps {
  onSubmit: (profile: Profile) => void;
}

export function ProfileForm({ onSubmit }: ProfileFormProps) {
  const [profile, setProfile] = useState<Profile>({
    name: '',
    title: '',
    skills: [],
    experience: 0,
    bio: '',
  });

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeSummary, setResumeSummary] = useState<string>('');

  const db = getFirestore(app);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (resumeFile) {
      try {
        const storage = getStorage(app);
        const storageRef = ref(storage, `resumes/${uuidv4()}_${resumeFile.name}`);
        await uploadBytes(storageRef, resumeFile);
        console.log('✅ Resume uploaded to Firebase Storage');
      } catch (err) {
        console.error('❌ Firebase upload failed:', err);
      }
    }

    const updatedProfile: Profile = {
      ...profile,
      bio: resumeSummary || profile.bio,
    };

    try {
      await addDoc(collection(db, 'profiles'), updatedProfile);
      console.log('✅ Profile saved to Firestore');
    } catch (err) {
      console.error('❌ Firestore save failed:', err);
    }

    onSubmit(updatedProfile);
  };

  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const skills = e.target.value.split(',').map(skill => skill.trim());
    setProfile(prev => ({ ...prev, skills }));
  };

  const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? '0' : e.target.value;
    const experience = parseInt(value) || 0;
    setProfile(prev => ({ ...prev, experience }));
  };

  const handleResumeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const text = await readAsText(file);
        setResumeSummary(text);
        setResumeFile(file);
      } catch (err) {
        console.error('Reading resume failed:', err);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          value={profile.name}
          onChange={e => setProfile(prev => ({ ...prev, name: e.target.value }))}
          className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-gray-800/50 text-white"
          required
        />
      </div>

      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
          Current Title
        </label>
        <input
          type="text"
          id="title"
          value={profile.title}
          onChange={e => setProfile(prev => ({ ...prev, title: e.target.value }))}
          className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-gray-800/50 text-white"
          required
        />
      </div>

      {/* Skills */}
      <div>
        <label htmlFor="skills" className="block text-sm font-medium text-gray-300 mb-2">
          Skills (comma-separated)
        </label>
        <input
          type="text"
          id="skills"
          value={profile.skills.join(', ')}
          onChange={handleSkillsChange}
          className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-gray-800/50 text-white"
          required
        />
      </div>

      {/* Experience */}
      <div>
        <label htmlFor="experience" className="block text-sm font-medium text-gray-300 mb-2">
          Years of Experience
        </label>
        <input
          type="number"
          id="experience"
          value={profile.experience.toString()}
          onChange={handleExperienceChange}
          className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-gray-800/50 text-white"
          required
          min="0"
        />
      </div>

      {/* Bio */}
      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-gray-300 mb-2">
          Professional Bio
        </label>
        <textarea
          id="bio"
          value={profile.bio}
          onChange={e => setProfile(prev => ({ ...prev, bio: e.target.value }))}
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-gray-800/50 text-white resize-none"
          required={!resumeSummary}
        />
      </div>

      {/* Resume Upload */}
      <div>
        <label htmlFor="resume" className="block text-sm font-medium text-gray-300 mb-2">
          Upload Resume (PDF/DOCX) – Optional
        </label>
        <input
          type="file"
          id="resume"
          accept=".pdf,.doc,.docx"
          onChange={handleResumeChange}
          className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-gray-800/50 text-white"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full py-3 px-6 text-white bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
      >
        Find Matching Jobs
      </button>
    </form>
  );
}
