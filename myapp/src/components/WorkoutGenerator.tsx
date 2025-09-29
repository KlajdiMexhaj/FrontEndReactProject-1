
import React, { useState, useCallback } from 'react';
import { generateWorkoutPlan, getExerciseDescription } from '../services/geminiService';
import { WorkoutPlan, Exercise } from '../types';
import Button from './ui/Button';
import Select from './ui/Select';
import Card from './ui/Card';
import Spinner from './ui/Spinner';
import ExerciseModal from './ExerciseModal';
import { WORKOUT_GOALS, EXPERIENCE_LEVELS, EQUIPMENT_OPTIONS } from '../constants';

const WorkoutGenerator: React.FC = () => {
    const [goal, setGoal] = useState<string>(WORKOUT_GOALS[0]);
    const [level, setLevel] = useState<string>(EXPERIENCE_LEVELS[0]);
    const [equipment, setEquipment] = useState<string>(EQUIPMENT_OPTIONS[0]);
    const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

    const handleGenerateWorkout = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setWorkoutPlan(null);
        try {
            const plan = await generateWorkoutPlan(goal, level, equipment);
            setWorkoutPlan(plan);
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [goal, level, equipment]);

    const handleExerciseClick = (exercise: Exercise) => {
        setSelectedExercise(exercise);
    };

    const handleCloseModal = () => {
        setSelectedExercise(null);
    };

    return (
        <div className="space-y-8 animate-in fade-in-0 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white">AI Workout Generator</h1>
                <p className="text-slate-400 mt-1">Tell us your goals, and we'll craft the perfect plan for you.</p>
            </div>

            <Card>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                    <Select id="goal" label="Your Primary Goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
                        {WORKOUT_GOALS.map(g => <option key={g} value={g}>{g}</option>)}
                    </Select>
                    <Select id="level" label="Experience Level" value={level} onChange={(e) => setLevel(e.target.value)}>
                        {EXPERIENCE_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                    </Select>
                    <Select id="equipment" label="Available Equipment" value={equipment} onChange={(e) => setEquipment(e.target.value)}>
                        {EQUIPMENT_OPTIONS.map(eq => <option key={eq} value={eq}>{eq}</option>)}
                    </Select>
                </div>
                <div className="mt-6 text-center">
                    <Button onClick={handleGenerateWorkout} isLoading={isLoading}>
                        {isLoading ? 'Crafting Your Plan...' : 'Generate Workout'}
                    </Button>
                </div>
            </Card>

            {isLoading && <Spinner text="GymGenius AI is thinking..." />}
            
            {error && <Card className="border-red-500 bg-red-900/20 text-red-300"><p className="font-semibold">Error:</p><p>{error}</p></Card>}

            {workoutPlan && (
                <Card className="animate-in fade-in-0 duration-500">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">{workoutPlan.planName}</h2>
                        <p className="text-slate-300 mt-2 max-w-2xl mx-auto">{workoutPlan.description}</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {workoutPlan.days.map((day) => (
                            <Card key={day.day} className="bg-slate-900/50">
                                <h3 className="font-bold text-white text-lg">{day.day}: <span className="text-cyan-400">{day.focus}</span></h3>
                                <ul className="mt-4 space-y-3">
                                    {day.exercises.map((exercise, index) => (
                                        <li 
                                            key={index}
                                            onClick={() => handleExerciseClick(exercise)}
                                            className="bg-slate-800 p-3 rounded-md hover:bg-slate-700 cursor-pointer transition-colors"
                                        >
                                            <p className="font-semibold text-slate-100">{exercise.name}</p>
                                            <p className="text-xs text-slate-400">{exercise.sets} sets of {exercise.reps} reps</p>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        ))}
                    </div>
                </Card>
            )}

            {selectedExercise && (
                <ExerciseModal 
                    exercise={selectedExercise}
                    isOpen={!!selectedExercise}
                    onClose={handleCloseModal}
                />
            )}
        </div>
    );
};

export default WorkoutGenerator;
