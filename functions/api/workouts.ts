import type { WorkoutResponse } from "../../shared/workout";
export function onRequestGet() {
  return Response.json(
    {
      source: "Cloudflare Pages Function",
      workouts: [
        {
          id: 1,
          muscle: "Chest",
          machine: "Chest press",
          weight: 25,
          reps: 12,
          sets: 3,
        },
        {
          id: 2,
          muscle: "Back",
          machine: "Lat pulldown",
          weight: 35,
          reps: 10,
          sets: 3,
        },
        {
          id: 3,
          muscle: "Legs",
          machine: "Leg press",
          weight: 80,
          reps: 12,
          sets: 3,
        },
        {
          id: 4,
          muscle: "Biceps",
          machine: "Preacher curl",
          weight: 15,
          reps: 10,
          sets: 3,
        },
        {
          id: 5,
          muscle: "Triceps",
          machine: "Cable pushdown",
          weight: 20,
          reps: 12,
          sets: 3,
        },
      ],
    } satisfies WorkoutResponse,
    { headers: { "Cache-Control": "no-store" } },
  );
}
