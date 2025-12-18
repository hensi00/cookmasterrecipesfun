import React, { useState, useEffect } from 'react';
import { Search, Filter, Lock, Clock, Flame, Star, Crown, Unlock, Zap, Heart, Smile, Coffee, Activity, PartyPopper } from 'lucide-react';
import { Recipe, User } from '../types';
import { searchRecipes } from '../services/geminiService';

interface DashboardProps {
  user: User;
  onSelectRecipe: (recipe: Recipe) => void;
  onUnlockRecipe: (recipe: Recipe) => void;
  onOpenChat: (initialMessage: string) => void;
}

const CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Healthy', 'Snacks'];

const MOODS = [
  { label: 'Tired', icon: <Coffee size={18} />, color: 'bg-blue-100 text-blue-600', message: "I'm feeling tired and lazy. Suggest something quick!" },
  { label: 'Happy', icon: <Smile size={18} />, color: 'bg-yellow-100 text-yellow-600', message: "I'm feeling happy! Show me something fun to cook." },
  { label: 'Fitness', icon: <Activity size={18} />, color: 'bg-green-100 text-green-600', message: "I'm in fitness mode. I need high protein, low fat." },
  { label: 'Stressed', icon: <Zap size={18} />, color: 'bg-purple-100 text-purple-600', message: "I'm stressed. I need some comfort food." },
  { label: 'Romantic', icon: <Heart size={18} />, color: 'bg-pink-100 text-pink-600', message: "It's a romantic date night. What should I cook?" },
  { label: 'Party', icon: <PartyPopper size={18} />, color: 'bg-orange-100 text-orange-600', message: "I'm hosting a party! I need snacks and appetizers." },
];

export const Dashboard: React.FC<DashboardProps> = ({ user, onSelectRecipe, onUnlockRecipe, onOpenChat }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRecipes();
    }, 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, activeCategory]);

  const fetchRecipes = async () => {
    setLoading(true);
    const results = await searchRecipes(searchQuery, activeCategory, user.preferences);
    setRecipes(results);
    setLoading(false);
  };

  return (
    <div className="pb-28 pt-4 px-4 xl:pb-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Hello, {user.name} 👋</h2>
          <p className="text-gray-500 text-sm">What are we cooking today?</p>
        </div>
        <div className="bg-yellow-100 px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-yellow-200">
          <Star size={16} className="text-yellow-600 fill-yellow-600" />
          <span className="font-bold text-yellow-800">{user.points}</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search recipes, ingredients..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white pl-12 pr-4 py-3 rounded-xl shadow-sm border border-gray-100 focus:ring-2 focus:ring-orange-500 outline-none"
        />
        <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
        <button className="absolute right-3 top-2.5 bg-orange-100 p-1.5 rounded-lg text-orange-600 hover:bg-orange-200 transition">
          <Filter size={18} />
        </button>
      </div>

      {/* Mood Selector */}
      <div className="mb-8">
        <h3 className="text-sm font-bold text-gray-700 mb-3 px-1">How are you feeling?</h3>
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {MOODS.map((mood) => (
            <button
              key={mood.label}
              onClick={() => onOpenChat(mood.message)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl whitespace-nowrap transition transform hover:scale-105 active:scale-95 ${mood.color}`}
            >
              {mood.icon}
              <span className="font-semibold text-sm">{mood.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-2 no-scrollbar">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition ${
              activeCategory === cat
                ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Recipe Grid 
          Mobile: 1 col
          Tablet (SM): 2 cols
          Tablet Landscape/Laptop (LG): 3 cols (Full width now, sidebar gone)
          Desktop (XL): 3 cols (Sidebar present)
          Large Desktop (2XL): 4 cols
      */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mb-4"></div>
          <p className="text-gray-400">Asking the Chef AI...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {recipes.length > 0 ? (
            recipes.map(recipe => {
              const isLocked = recipe.isPremium && !user.unlockedRecipes.includes(recipe.id);
              const canUnlock = user.points >= recipe.cost;
              const isMaster = recipe.cost >= 500; // Define master recipes by cost threshold

              return (
                <div
                  key={recipe.id}
                  onClick={() => !isLocked ? onSelectRecipe(recipe) : null}
                  className={`group relative bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer ${isLocked ? 'ring-1 ring-gray-200' : 'hover:-translate-y-1'}`}
                >
                  {/* Image Section */}
                  <div className="h-48 overflow-hidden relative">
                     <img
                      src={recipe.image}
                      alt={recipe.title}
                      className={`w-full h-full object-cover transition duration-700 group-hover:scale-110 ${isLocked ? 'grayscale blur-[2px] opacity-80' : ''}`}
                    />
                    
                    {/* Master / Premium Badges */}
                    {recipe.isPremium && !isLocked && (
                      <div className={`absolute top-3 right-3 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm ${isMaster ? 'bg-gray-900 border border-yellow-500 text-yellow-400' : 'bg-black/60'}`}>
                        {isMaster ? <Crown size={12} className="fill-yellow-400" /> : <Star size={12} className="fill-yellow-400 text-yellow-400" />}
                        {isMaster ? 'MASTER RECIPE' : 'PREMIUM'}
                      </div>
                    )}

                    {/* Locked Overlay */}
                    {isLocked && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] flex flex-col items-center justify-center text-white p-4 text-center animate-in fade-in">
                        <div className={`p-3 rounded-full mb-3 ${isMaster ? 'bg-yellow-500/20 text-yellow-400 ring-2 ring-yellow-500' : 'bg-white/20'}`}>
                          <Lock size={28} />
                        </div>
                        <p className={`font-bold uppercase tracking-wider text-xs mb-1 ${isMaster ? 'text-yellow-400' : 'text-gray-300'}`}>
                          {isMaster ? 'Master Class Locked' : 'Premium Recipe'}
                        </p>
                        <p className="font-bold text-xl mb-4">{recipe.cost} Points</p>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onUnlockRecipe(recipe);
                          }}
                          disabled={!canUnlock}
                          className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
                            canUnlock 
                              ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-400 shadow-lg shadow-yellow-500/30 transform active:scale-95' 
                              : 'bg-gray-700 text-gray-400 cursor-not-allowed border border-gray-600'
                          }`}
                        >
                          {canUnlock ? <><Unlock size={14} /> Unlock Now</> : `Need ${recipe.cost - user.points} more pts`}
                        </button>
                      </div>
                    )}
                  </div>
                  
                  {/* Details Section */}
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className={`font-bold text-lg leading-tight line-clamp-1 ${isLocked ? 'text-gray-400' : 'text-gray-800'}`}>
                          {recipe.title}
                      </h3>
                    </div>
                    <p className="text-gray-500 text-sm mb-3 line-clamp-2">{recipe.description}</p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
                      <div className="flex items-center gap-1">
                        <Clock size={14} /> {recipe.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame size={14} className={recipe.difficulty === 'Hard' ? 'text-red-500' : 'text-gray-400'} /> 
                        {recipe.difficulty}
                      </div>
                      <div className="flex items-center gap-1">
                         {recipe.calories} kcal
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
             <div className="col-span-full text-center py-10">
                <p className="text-gray-500 text-lg">No recipes found for this category.</p>
                <button 
                  onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                  className="mt-4 text-orange-600 font-bold hover:underline"
                >
                  View All Recipes
                </button>
             </div>
          )}
        </div>
      )}
    </div>
  );
};