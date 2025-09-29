
import React, { useState, useEffect } from 'react';
import { Exercise } from '../types';
import Modal from './ui/Modal';
import Spinner from './ui/Spinner';
import { getExerciseDescription } from '../services/geminiService';

interface ExerciseModalProps {
  exercise: Exercise;
  isOpen: boolean;
  onClose: () => void;
}

const ExerciseModal: React.FC<ExerciseModalProps> = ({ exercise, isOpen, onClose }) => {
  const [description, setDescription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const fetchDescription = async () => {
        setIsLoading(true);
        setError(null);
        try {
          const desc = await getExerciseDescription(exercise.name);
          setDescription(desc);
        } catch (err: any) {
          setError(err.message || 'Could not load exercise details.');
        } finally {
          setIsLoading(false);
        }
      };
      fetchDescription();
    }
  }, [isOpen, exercise.name]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={exercise.name}>
        <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-700 p-3 rounded-lg">
                <div>
                    <p className="text-sm text-slate-400">Category</p>
                    <p className="font-semibold text-white">{exercise.category}</p>
                </div>
                <div>
                    <p className="text-sm text-slate-400">Sets</p>
                    <p className="font-semibold text-white">{exercise.sets}</p>
                </div>
                 <div>
                    <p className="text-sm text-slate-400">Reps</p>
                    <p className="font-semibold text-white">{exercise.reps}</p>
                </div>
            </div>

            <div>
                <h3 className="font-bold text-lg text-cyan-400 mb-2">How to Perform</h3>
                {isLoading && <Spinner size="sm" />}
                {error && <p className="text-red-400">{error}</p>}
                {description && <p className="text-slate-300 whitespace-pre-wrap">{description}</p>}
            </div>
            
             <div className="aspect-video bg-slate-700 rounded-lg flex items-center justify-center mt-4">
                 <img src={`https://picsum.photos/seed/${exercise.name}/600/400`} alt={exercise.name} className="rounded-lg object-cover w-full h-full"/>
             </div>
        </div>
    </Modal>
  );
};

export default ExerciseModal;
