export type Workout = {
  id: number;
  muscle: string;
  machine: string;
  weight: number;
  reps: number;
  sets: number;
};
export type WorkoutResponse = { source: string; workouts: Workout[] };
