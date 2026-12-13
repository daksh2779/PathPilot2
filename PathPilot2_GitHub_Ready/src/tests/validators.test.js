import { validateStudyGoal } from '../utils/validators';

describe('validateStudyGoal utility', () => {
  test('fails when title is shorter than 3 characters', () => {
    const res = validateStudyGoal({
      title: 'JS',
      targetHours: 5,
      trackId: 'frontend-architect',
    });
    expect(res.isValid).toBe(false);
    expect(res.errors.title).toMatch(/at least 3 characters/i);
  });

  test('passes with valid goal inputs', () => {
    const res = validateStudyGoal({
      title: 'Master React Custom Hooks',
      targetHours: 8,
      trackId: 'frontend-architect',
    });
    expect(res.isValid).toBe(true);
    expect(res.errors).toEqual({});
  });
});
