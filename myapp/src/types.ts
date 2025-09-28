export enum View {
    Home = 'Home',
    Dashboard = 'Dashboard',
    WorkoutGenerator = 'Workout Generator',
    Nutrition = 'Nutrition Corner',
}


export interface Exercise {
    name: string;
    sets: string;
    reps: string;
    category: 'Warm-up' | 'Strength' | 'Cardio' | 'Cooldown';
}


export interface WorkoutDay {
    day: string;
    focus: string;
    exercises: Exercise[];
}

export interface WorkoutPlan {
    planName: string;
    description: string;
    days: WorkoutDay[];
}