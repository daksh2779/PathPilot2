export function validateStudyGoal({ title, targetHours, trackId }) {
  const errors = {};

  if (!title || title.trim().length < 3) {
    errors.title = 'Goal title must be at least 3 characters long.';
  } else if (title.trim().length > 80) {
    errors.title = 'Goal title must be under 80 characters.';
  }

  const hours = Number(targetHours);
  if (!targetHours || Number.isNaN(hours) || hours < 1 || hours > 100) {
    errors.targetHours = 'Enter valid study hours between 1 and 100.';
  }

  if (!trackId) {
    errors.trackId = 'Please select a learning track.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
