import React from 'react';
import { View } from './types';

export const LogoIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
    </svg>
);

export const DashboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
  </svg>
);

export const DumbbellIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 21v-5.25m0 0a2.25 2.25 0 0 0-2.25-2.25H7.5a2.25 2.25 0 0 0-2.25 2.25v.75m-1.5-9.75a.75.75 0 0 1 .75-.75h13.5a.75.75 0 0 1 .75.75v5.25m-15 0v-5.25a2.25 2.25 0 0 1 2.25-2.25h9a2.25 2.25 0 0 1 2.25 2.25v5.25m-1.5-5.25h-10.5" />
  </svg>
);

export const NutritionIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" >
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.158.79.44 1.086l.512.512c.292.292.672.44 1.086.44.23 0 .454-.035.664-.1a6.678 6.678 0 0 1 5.334 5.334c.065.21.1.433.1.664 0 .414-.158.79-.44 1.086l-.512.512c-.292.292-.672.44-1.086.44-.23 0-.454-.035-.664-.1a6.678 6.678 0 0 1-5.334 5.334c-.21.065-.433.1-.664.1-.414 0-.79-.158-1.086-.44l-.512-.512c-.292-.292-.44-.672-.44-1.086 0-.23.035-.454.1-.664a6.678 6.678 0 0 1 5.334-5.334c.21-.065.433-.1.664-.1.414 0 .79.158 1.086.44l.512.512c.292.292.44.672.44 1.086 0 .23-.035.454-.1.664a6.678 6.678 0 0 1-5.334 5.334c-.21.065-.433.1-.664.1-.414 0-.79-.158-1.086-.44l-.512-.512c-.292-.292-.44-.672-.44-1.086 0-.23.035-.454.1-.664a6.678 6.678 0 0 1 5.334-5.334c.21-.065.433-.1.664-.1.414 0 .79.158 1.086.44l.512.512c.292.292.44.672.44 1.086 0 .23-.035.454-.1.664a6.678 6.678 0 0 1-5.334 5.334 1.5 1.5 0 0 1-1.41-1.41 6.678 6.678 0 0 1 5.334-5.334c.21-.065.433-.1.664-.1.414 0 .79.158 1.086.44l.512.512c.292.292.44.672.44 1.086 0 .23-.035.454-.1.664a6.678 6.678 0 0 1-5.334 5.334c-.21.065-.433.1-.664.1-.414 0-.79-.158-1.086-.44l-.512-.512c-.292-.292-.44-.672-.44-1.086 0-.23.035-.454.1-.664a6.678 6.678 0 0 1 5.334-5.334 1.5 1.5 0 0 1-1.41-1.41z" />
    </svg>
);

export const LogoutIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
    </svg>
);


export const NAV_ITEMS = [
    { id: View.Dashboard, label: View.Dashboard, icon: DashboardIcon},
    { id: View.WorkoutGenerator, label: View.WorkoutGenerator, icon: DumbbellIcon },
    { id: View.Nutrition, label: View.Nutrition, icon: NutritionIcon },
];

export const WORKOUT_GOALS = [
    "Build Muscle",
    "Lose Fat",
    "Improve Endurance",
    "Increase Strength",
    "General Fitness"
];

export const EXPERIENCE_LEVELS = [
    "Beginner",
    "Intermediate",
    "Advanced"
];

export const EQUIPMENT_OPTIONS = [
    "None (Bodyweight only)",
    "Basic (Dumbbells, Resistance Bands)",
    "Full Gym Access"
];