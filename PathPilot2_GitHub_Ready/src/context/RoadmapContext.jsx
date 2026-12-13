import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { TRACKS_DATA } from '../data/tracksData';
import { useLocalStorage } from '../hooks/useLocalStorage';

const RoadmapContext = createContext(null);

export function RoadmapProvider({ children }) {
  const [tracks] = useState(TRACKS_DATA);
  const [completedMilestones, setCompletedMilestones] = useLocalStorage(
    'pathpilot_completed_milestones',
    ['fe-1']
  );
  const [milestoneNotes, setMilestoneNotes] = useLocalStorage('pathpilot_notes', {});
  const [studyGoals, setStudyGoals] = useLocalStorage('pathpilot_study_goals', [
    {
      id: 'g-1',
      title: 'Complete React Router & Context Architecture',
      targetHours: 6,
      trackId: 'frontend-architect',
      completed: false,
    },
  ]);

  const toggleMilestone = useCallback(
    (milestoneId) => {
      setCompletedMilestones((prev) =>
        prev.includes(milestoneId)
          ? prev.filter((id) => id !== milestoneId)
          : [...prev, milestoneId]
      );
    },
    [setCompletedMilestones]
  );

  const saveMilestoneNote = useCallback(
    (milestoneId, noteText) => {
      setMilestoneNotes((prev) => ({
        ...prev,
        [milestoneId]: noteText,
      }));
    },
    [setMilestoneNotes]
  );

  // CRUD for Study Goals
  const addStudyGoal = useCallback(
    (goalInput) => {
      const newGoal = {
        id: `goal-${Date.now()}`,
        completed: false,
        ...goalInput,
        targetHours: Number(goalInput.targetHours),
      };
      setStudyGoals((prev) => [newGoal, ...prev]);
    },
    [setStudyGoals]
  );

  const toggleStudyGoal = useCallback(
    (goalId) => {
      setStudyGoals((prev) =>
        prev.map((goal) =>
          goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
        )
      );
    },
    [setStudyGoals]
  );

  const deleteStudyGoal = useCallback(
    (goalId) => {
      setStudyGoals((prev) => prev.filter((goal) => goal.id !== goalId));
    },
    [setStudyGoals]
  );

  const stats = useMemo(() => {
    const allMilestones = tracks.flatMap((t) => t.milestones);
    const totalMilestones = allMilestones.length;
    const completedCount = allMilestones.filter((m) =>
      completedMilestones.includes(m.id)
    ).length;
    const completedHours = allMilestones
      .filter((m) => completedMilestones.includes(m.id))
      .reduce((sum, m) => sum + m.hours, 0);
    const completionRate =
      totalMilestones > 0 ? Math.round((completedCount / totalMilestones) * 100) : 0;

    return {
      totalMilestones,
      completedCount,
      completedHours,
      completionRate,
    };
  }, [tracks, completedMilestones]);

  const value = useMemo(
    () => ({
      tracks,
      completedMilestones,
      toggleMilestone,
      milestoneNotes,
      saveMilestoneNote,
      studyGoals,
      addStudyGoal,
      toggleStudyGoal,
      deleteStudyGoal,
      stats,
    }),
    [
      tracks,
      completedMilestones,
      toggleMilestone,
      milestoneNotes,
      saveMilestoneNote,
      studyGoals,
      addStudyGoal,
      toggleStudyGoal,
      deleteStudyGoal,
      stats,
    ]
  );

  return <RoadmapContext.Provider value={value}>{children}</RoadmapContext.Provider>;
}

export const useRoadmap = () => {
  const context = useContext(RoadmapContext);
  if (!context) throw new Error('useRoadmap must be used within RoadmapProvider');
  return context;
};
