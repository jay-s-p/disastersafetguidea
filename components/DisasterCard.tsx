import React from 'react';
import type { Disaster } from '../types';
import { SafetyShieldIcon } from './Icons';

interface DisasterCardProps {
  disaster: Disaster;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const DisasterCard: React.FC<DisasterCardProps> = ({ disaster, isSelected, onSelect }) => {
  const baseClasses = "flex flex-col items-center justify-center p-4 rounded-lg shadow-sm cursor-pointer transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-lg";
  const selectedClasses = "bg-blue-600 text-white ring-2 ring-blue-700 ring-offset-2";
  const unselectedClasses = "bg-slate-800 text-slate-200 hover:bg-slate-700";

  return (
    <div
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
      onClick={() => onSelect(disaster.id)}
      role="button"
      aria-pressed={isSelected}
      tabIndex={0}
    >
      {/* Fix: Property 'icon' does not exist on type 'Disaster'. Using a static icon as a placeholder. */}
      <SafetyShieldIcon className="h-12 w-12 mb-2" />
      {/* Fix: Property 'name' does not exist on type 'Disaster'. Name is nested in translations. Using 'en' as default. */}
      <span className="text-sm font-semibold text-center">{disaster.translations.en.name}</span>
    </div>
  );
};