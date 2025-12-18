import React from 'react';
import { Home, Gamepad2, User as UserIcon, Award } from 'lucide-react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  isDesktop?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView, isDesktop = false }) => {
  
  if (isDesktop) {
    return (
      <nav className="flex flex-col gap-2">
        <button
          onClick={() => onChangeView(ViewState.DASHBOARD)}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
            currentView === ViewState.DASHBOARD 
              ? 'bg-orange-50 text-orange-600' 
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Home size={20} />
          Recipes
        </button>

        <button
          onClick={() => onChangeView(ViewState.CHALLENGES)}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
            currentView === ViewState.CHALLENGES 
              ? 'bg-orange-50 text-orange-600' 
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Award size={20} />
          Challenges
        </button>

        <button
          onClick={() => onChangeView(ViewState.GAME)}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
            currentView === ViewState.GAME 
              ? 'bg-orange-50 text-orange-600' 
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Gamepad2 size={20} />
          Play Game
        </button>

        <button
          onClick={() => onChangeView(ViewState.PROFILE_VIEW)}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
            currentView === ViewState.PROFILE_VIEW 
              ? 'bg-orange-50 text-orange-600' 
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <UserIcon size={20} />
          Profile
        </button>
      </nav>
    );
  }

  // Mobile & Tablet Bottom Nav
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] safe-pb w-full">
      <div className="w-full px-6 py-3 flex justify-around items-center md:px-12">
        <button
          onClick={() => onChangeView(ViewState.DASHBOARD)}
          className={`flex flex-col items-center gap-1 transition min-w-[64px] ${
            currentView === ViewState.DASHBOARD ? 'text-orange-500' : 'text-gray-400'
          }`}
        >
          <Home size={24} />
          <span className="text-xs font-medium">Recipes</span>
        </button>

        <button
          onClick={() => onChangeView(ViewState.CHALLENGES)}
          className={`flex flex-col items-center gap-1 transition min-w-[64px] ${
            currentView === ViewState.CHALLENGES ? 'text-orange-500' : 'text-gray-400'
          }`}
        >
          <Award size={24} />
          <span className="text-xs font-medium">Daily</span>
        </button>

        <button
          onClick={() => onChangeView(ViewState.GAME)}
          className={`relative -top-6 bg-gray-900 text-white p-4 rounded-full shadow-lg shadow-gray-400 transition transform active:scale-95 ${
            currentView === ViewState.GAME ? 'ring-4 ring-orange-200' : ''
          }`}
        >
          <Gamepad2 size={28} />
        </button>

        <button
          onClick={() => onChangeView(ViewState.PROFILE_VIEW)}
          className={`flex flex-col items-center gap-1 transition min-w-[64px] ${
            currentView === ViewState.PROFILE_VIEW ? 'text-orange-500' : 'text-gray-400'
          }`}
        >
          <UserIcon size={24} />
          <span className="text-xs font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
};