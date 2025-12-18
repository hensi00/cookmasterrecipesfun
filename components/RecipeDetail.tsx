import React, { useState, useEffect } from 'react';
import { ArrowLeft, Play, Clock, Flame, Users, Award, ExternalLink } from 'lucide-react';
import { Recipe } from '../types';
import { getRecipeDetails } from '../services/geminiService';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
  onComplete: () => void;
}

export const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, onBack, onComplete }) => {
  const [details, setDetails] = useState<{ ingredients: string[]; instructions: string[] } | null>(null);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'instructions'>('ingredients');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      const data = await getRecipeDetails(recipe.title);
      setDetails({
        ingredients: data.ingredients || recipe.ingredients || [],
        instructions: data.instructions || recipe.instructions || []
      });
      setLoading(false);
    };
    fetchDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recipe]);

  const openVideo = () => {
    const query = encodeURIComponent(`${recipe.title} recipe video tutorial`);
    window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white pb-24 relative lg:pb-0 lg:flex lg:h-screen lg:overflow-hidden">
      {/* Hero Image - Stacks on mobile/tablet, Split view on Desktop */}
      <div className="h-72 relative md:h-96 shrink-0 lg:h-full lg:w-5/12 lg:flex-none">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition z-10"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="absolute bottom-6 left-6 right-6">
          <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">
            {recipe.category}
          </span>
          <h1 className="text-3xl font-bold text-white mb-2 leading-tight md:text-4xl">{recipe.title}</h1>
          <div className="flex items-center gap-4 text-white/90 text-sm md:text-base">
            <span className="flex items-center gap-1"><Clock size={16} /> {recipe.time}</span>
            <span className="flex items-center gap-1"><Flame size={16} /> {recipe.difficulty}</span>
            <span className="flex items-center gap-1"><Users size={16} /> 2 Servings</span>
          </div>
        </div>
      </div>

      {/* Content - Scrolls separately on Desktop */}
      <div className="bg-white rounded-t-3xl -mt-6 relative px-6 pt-8 flex-1 lg:mt-0 lg:rounded-none lg:w-7/12 lg:overflow-y-auto lg:px-12 lg:pt-12">
        <div className="max-w-3xl mx-auto">
          {/* Video Player Button */}
          <button 
            onClick={openVideo}
            className="w-full bg-orange-50 rounded-xl p-4 flex items-center gap-4 mb-6 cursor-pointer hover:bg-orange-100 transition group border border-orange-100"
          >
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-red-200 group-hover:scale-110 transition">
              <Play size={20} fill="white" />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                Watch Video Tutorial <ExternalLink size={14} className="text-gray-400" />
              </h3>
              <p className="text-sm text-gray-500">Open step-by-step guide on YouTube</p>
            </div>
          </button>

          {/* Tabs */}
          <div className="flex border-b border-gray-100 mb-6">
            <button
              onClick={() => setActiveTab('ingredients')}
              className={`flex-1 py-3 font-medium text-sm transition relative ${
                activeTab === 'ingredients' ? 'text-orange-600' : 'text-gray-400'
              }`}
            >
              Ingredients
              {activeTab === 'ingredients' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 rounded-t-full"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('instructions')}
              className={`flex-1 py-3 font-medium text-sm transition relative ${
                activeTab === 'instructions' ? 'text-orange-600' : 'text-gray-400'
              }`}
            >
              Instructions
              {activeTab === 'instructions' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 rounded-t-full"></div>
              )}
            </button>
          </div>

          {loading ? (
             <div className="space-y-4 animate-pulse">
               <div className="h-4 bg-gray-200 rounded w-3/4"></div>
               <div className="h-4 bg-gray-200 rounded w-1/2"></div>
               <div className="h-4 bg-gray-200 rounded w-5/6"></div>
             </div>
          ) : (
            <div className="space-y-4 pb-8">
              {activeTab === 'ingredients' ? (
                <ul className="space-y-3">
                  {details?.ingredients.map((ing, idx) => (
                    <li key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 hover:border-orange-200 transition">
                      <div className="w-2 h-2 rounded-full bg-orange-400 shrink-0"></div>
                      <span className="text-gray-700">{ing}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-6">
                  {details?.instructions.map((step, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-sm border border-orange-200">
                        {idx + 1}
                      </div>
                      <p className="text-gray-600 leading-relaxed pt-1">{step}</p>
                    </div>
                  ))}
                  
                  <button 
                    onClick={onComplete}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl mt-8 shadow-lg shadow-green-200 transition flex items-center justify-center gap-2 transform active:scale-95"
                  >
                    <Award size={20} /> I Made This! (+50 Points)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};