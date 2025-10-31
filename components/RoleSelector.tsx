
import React from 'react';
import { UserRole } from '../types';
import { TrashIcon } from './icons/TrashIcon';
import { MapPinIcon } from './icons/MapPinIcon';
import { RecycleIcon } from './icons/RecycleIcon';
import { ChartBarIcon } from './icons/ChartBarIcon';

interface RoleSelectorProps {
  selectedRole: UserRole;
  onSelectRole: (role: UserRole) => void;
}

const roles = [
  { role: UserRole.Citizen, icon: TrashIcon },
  { role: UserRole.Collector, icon: MapPinIcon },
  { role: UserRole.Recycler, icon: RecycleIcon },
  { role: UserRole.Admin, icon: ChartBarIcon },
];

const RoleSelector: React.FC<RoleSelectorProps> = ({ selectedRole, onSelectRole }) => {
  return (
    <div className="bg-white p-2 rounded-lg shadow-sm flex flex-wrap justify-center gap-2">
      {roles.map(({ role, icon: Icon }) => {
        const isSelected = selectedRole === role;
        return (
          <button
            key={role}
            onClick={() => onSelectRole(role)}
            className={`flex-1 min-w-[120px] flex items-center justify-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue ${
              isSelected
                ? 'bg-brand-blue text-white shadow'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Icon className="h-5 w-5" />
            <span>{role}</span>
          </button>
        );
      })}
    </div>
  );
};

export default RoleSelector;
