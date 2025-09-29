
import React, { useState, useCallback } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import Select from './ui/Select';
import Spinner from './ui/Spinner';
import { getNutritionTips } from '../services/geminiService';
import { WORKOUT_GOALS } from '../constants';

const NutritionCorner: React.FC = () => {
    const [goal, setGoal] = useState<string>(WORKOUT_GOALS[0]);
    const [tips, setTips] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGetTips = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setTips([]);
        try {
            const fetchedTips = await getNutritionTips(goal);
            setTips(fetchedTips);
        } catch (err: any) {
            setError(err.message || "Failed to fetch tips.");
        } finally {
            setIsLoading(false);
        }
    }, [goal]);

    return (
        <div className="space-y-8 animate-in fade-in-0 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white">AI Nutrition Corner</h1>
                <p className="text-slate-400 mt-1">Get quick, actionable nutrition advice tailored to your goals.</p>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row items-end gap-4">
                    <div className="w-full sm:w-auto sm:flex-1">
                        <Select
                            id="nutrition-goal"
                            label="Select a Goal for Nutrition Advice"
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                        >
                            {WORKOUT_GOALS.map(g => <option key={g} value={g}>{g}</option>)}
                        </Select>
                    </div>
                    <Button onClick={handleGetTips} isLoading={isLoading}>
                        {isLoading ? 'Getting Tips...' : 'Get Tips'}
                    </Button>
                </div>
            </Card>

            {isLoading && <Spinner text="Fetching nutritional wisdom..." />}
            {error && <Card className="border-red-500 bg-red-900/20 text-red-300"><p className="font-semibold">Error:</p><p>{error}</p></Card>}

            {tips.length > 0 && (
                <Card className="animate-in fade-in-0 duration-500">
                     <h2 className="text-2xl font-bold text-white mb-4">
                        Nutrition Tips for <span className="text-cyan-400">{goal}</span>
                    </h2>
                    <ul className="space-y-4">
                        {tips.map((tip, index) => (
                            <li key={index} className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg">
                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold text-sm mt-1">
                                    {index + 1}
                                </div>
                                <p className="text-slate-300">{tip}</p>
                            </li>
                        ))}
                    </ul>
                </Card>
            )}
        </div>
    );
};

export default NutritionCorner;
