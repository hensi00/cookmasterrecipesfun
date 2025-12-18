import React, { useState, useRef } from 'react';
import { Check, User as UserIcon, Camera } from 'lucide-react';
import { User } from '../types';

interface ProfileSetupProps {
  initialIdentifier: string;
  onComplete: (user: User) => void;
}

const DIET_OPTIONS = ['Vegetarian', 'Vegan', 'Non-Veg', 'Keto', 'Gluten-Free', 'Paleo'];

export const ProfileSetup: React.FC<ProfileSetupProps> = ({ initialIdentifier, onComplete }) => {
  const [name, setName] = useState('');
  const [selectedDiets, setSelectedDiets] = useState<string[]>([]);
  const [avatarPreview, setAvatarPreview] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleDiet = (diet: string) => {
    setSelectedDiets(prev => 
      prev.includes(diet) ? prev.filter(d => d !== diet) : [...prev, diet]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleComplete = () => {
    const defaultAvatar = `https://ui-avatars.com/api/?name=${name || 'Chef'}&background=f97316&color=fff`;
    onComplete({
      name: name || 'Chef',
      email: initialIdentifier, // This will act as the unique ID for the user
      avatar: avatarPreview || defaultAvatar,
      points: 100, // Welcome bonus
      preferences: selectedDiets,
      unlockedRecipes: [],
      badges: ['Newbie Chef'],
      completedChallenges: []
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl w-full max-w-lg">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Setup Profile</h1>
          <p className="text-gray-500 mt-1 text-sm">Add a photo and tell us about yourself.</p>
        </div>

        <div className="flex justify-center mb-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="relative w-28 h-28 rounded-full flex items-center justify-center border-4 border-orange-100 shadow-sm cursor-pointer group bg-gray-50 overflow-hidden hover:border-orange-200 transition"
          >
             {avatarPreview ? (
               <img src={avatarPreview} alt="Preview" className="w-full h-full object-cover" />
             ) : (
               <UserIcon size={40} className="text-orange-300" />
             )}
             
             <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
               <Camera className="text-white" size={24} />
             </div>
             
             {!avatarPreview && (
               <div className="absolute bottom-2 bg-white/90 p-1.5 rounded-full shadow-sm">
                 <Camera size={14} className="text-orange-500" />
               </div>
             )}
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        <div className="space-y-5">
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-center">
            <span className="text-xs text-gray-500 block uppercase tracking-wider font-bold mb-1">Logged in as</span>
            <span className="font-medium text-gray-800 text-sm">{initialIdentifier}</span>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none transition"
              placeholder="Master Chef Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Preferences</label>
            <div className="flex flex-wrap gap-2">
              {DIET_OPTIONS.map(diet => (
                <button
                  key={diet}
                  onClick={() => toggleDiet(diet)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                    selectedDiets.includes(diet)
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {diet} {selectedDiets.includes(diet) && <Check size={14} className="inline ml-1" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleComplete}
          className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl mt-6 shadow-lg hover:shadow-xl hover:bg-black transition transform active:scale-[0.99]"
        >
          Start Cooking
        </button>
      </div>
    </div>
  );
};