
import React from 'react';
import { LEADERBOARD_DATA, BADGES } from '../constants';
import { TrophyIcon } from './icons/TrophyIcon';

const Leaderboard: React.FC<{ currentUserPoints: number }> = ({ currentUserPoints }) => {
  // Update "You" with the current points from state
  const updatedLeaderboard = LEADERBOARD_DATA.map(user => 
    user.isCurrentUser ? { ...user, points: currentUserPoints } : user
  ).sort((a, b) => b.points - a.points);

  const getRankColor = (rank: number) => {
    if (rank === 0) return 'text-yellow-500';
    if (rank === 1) return 'text-gray-400';
    if (rank === 2) return 'text-yellow-700';
    return 'text-gray-500';
  };

  return (
    <div className="animate-fade-in grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Leaderboard Section */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <TrophyIcon className="h-6 w-6 text-yellow-500" />
          Community Leaderboard
        </h3>
        <div className="space-y-2">
          {updatedLeaderboard.map((user, index) => (
            <div
              key={user.id}
              className={`p-3 rounded-lg flex items-center justify-between ${
                user.isCurrentUser ? 'bg-blue-100 border-2 border-brand-blue' : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-4">
                <span className={`font-bold w-6 text-center text-lg ${getRankColor(index)}`}>{index + 1}</span>
                <span className="font-semibold text-gray-700">{user.name}</span>
              </div>
              <span className="font-bold text-brand-green">{user.points.toLocaleString()} GP</span>
            </div>
          ))}
        </div>
      </div>

      {/* Badges Section */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Your Badges</h3>
        <div className="space-y-4">
          {BADGES.map(badge => {
            const isUnlocked = currentUserPoints >= badge.pointsRequired;
            return (
              <div
                key={badge.name}
                className={`flex items-center space-x-4 p-4 rounded-lg transition-all ${
                  isUnlocked ? 'bg-green-50' : 'bg-gray-100 opacity-60'
                }`}
              >
                <div className={`p-2 rounded-full ${isUnlocked ? 'bg-yellow-400' : 'bg-gray-300'}`}>
                  <badge.icon className={`h-8 w-8 ${isUnlocked ? 'text-white' : 'text-gray-500'}`} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{badge.name}</h4>
                  <p className="text-sm text-gray-600">{badge.description}</p>
                  <p className={`text-xs font-semibold ${isUnlocked ? 'text-green-600' : 'text-gray-500'}`}>
                    {isUnlocked ? 'UNLOCKED!' : `Unlock at ${badge.pointsRequired} points`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;