import { WorkoutPlan } from "../types";

// ----- WORKOUT PLAN -----
export const generateWorkoutPlan = async (
  goal: string,
  level: string,
  equipment: string
): Promise<WorkoutPlan> => {
  // Simple mock data. You can expand this logic if needed.
  const workoutPlan: WorkoutPlan = {
    planName: `${level} ${goal} Plan`,
    description: `A basic 3-day plan for ${goal} using ${equipment}.`,
    days: [
      {
        day: "Day 1",
        focus: "Full Body Strength",
        exercises: [
          { name: "Bodyweight Squats", sets: "3", reps: "12", category: "Strength" },
          { name: "Push-ups", sets: "3", reps: "10", category: "Strength" },
          { name: "Plank", sets: "3", reps: "30 seconds", category: "Strength" },
        ],
      },
      {
        day: "Day 2",
        focus: "Cardio & Core",
        exercises: [
          { name: "Jumping Jacks", sets: "3", reps: "30 seconds", category: "Cardio" },
          { name: "Mountain Climbers", sets: "3", reps: "20", category: "Cardio" },
          { name: "Crunches", sets: "3", reps: "15", category: "Strength" },
        ],
      },
      {
        day: "Day 3",
        focus: "Upper Body",
        exercises: [
          { name: "Dumbbell Rows", sets: "3", reps: "12", category: "Strength" },
          { name: "Overhead Press", sets: "3", reps: "10", category: "Strength" },
          { name: "Arm Circles", sets: "2", reps: "30 seconds", category: "Warm-up" },
        ],
      },
    ],
  };

  return workoutPlan;
};

// ----- EXERCISE DESCRIPTION -----
export const getExerciseDescription = async (exerciseName: string): Promise<string> => {
  // Hard-coded descriptions. Add more cases as needed.
  switch (exerciseName.toLowerCase()) {
    case "push-ups":
      return "Start in a plank position with hands under shoulders. Lower your chest toward the floor while inhaling, then push back up while exhaling. Keep your body straight.";
    case "squats":
    case "bodyweight squats":
      return "Stand with feet shoulder-width apart. Lower hips down and back like sitting in a chair. Keep chest up and knees aligned. Exhale as you return to standing.";
    default:
      return `No description available for "${exerciseName}".`;
  }
};

// ----- NUTRITION TIPS -----
export const getNutritionTips = async (goal: string): Promise<string[]> => {
  // Simple static suggestions. Could be conditional by goal.
  if (goal.toLowerCase().includes("weight loss")) {
    return [
      "Eat more vegetables and high-fiber foods.",
      "Drink water before meals.",
      "Avoid sugary drinks.",
      "Practice portion control.",
      "Include lean proteins in each meal.",
    ];
  }

  if (goal.toLowerCase().includes("muscle")) {
    return [
      "Increase protein intake with lean meats or legumes.",
      "Eat every 3–4 hours to fuel muscles.",
      "Add healthy carbs like oats and rice.",
      "Stay hydrated for recovery.",
      "Consume protein after workouts.",
    ];
  }

  // Generic fallback
  return [
    "Stay hydrated with at least 2 liters of water per day.",
    "Eat whole, unprocessed foods when possible.",
    "Balance carbs, proteins, and fats.",
    "Avoid skipping meals.",
    "Plan snacks ahead to avoid junk food.",
  ];
};
