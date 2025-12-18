import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { RecipeDetail } from './components/RecipeDetail';
import { Game } from './components/Game';
import { ChatBot } from './components/ChatBot';
import { Navigation } from './components/Navigation';
import { Auth } from './components/Auth';
import { ProfileSetup } from './components/ProfileSetup';
import { Challenges } from './components/Challenges';
import { ViewState, User, Recipe, Challenge } from './types';
import { Award, ChefHat, LogOut, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.AUTH);
  const [user, setUser] = useState<User | null>(null);
  const [authIdentifier, setAuthIdentifier] = useState(''); // Stores Email or Phone
  
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  
  // ChatBot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInitialMessage, setChatInitialMessage] = useState('');

  const handleLogin = (identifier: string) => {
    setAuthIdentifier(identifier);
    setView(ViewState.PROFILE_SETUP);
  };

  const handleProfileComplete = (newUser: User) => {
    setUser(newUser);
    setView(ViewState.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    setAuthIdentifier('');
    setView(ViewState.AUTH);
  };

  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setView(ViewState.RECIPE_DETAIL);
  };

  const handleUnlockRecipe = (recipe: Recipe) => {
    if (!user) return;
    if (user.points >= recipe.cost) {
      setUser({
        ...user,
        points: user.points - recipe.cost,
        unlockedRecipes: [...user.unlockedRecipes, recipe.id]
      });
    } else {
      alert("Not enough points! Play games to earn more.");
    }
  };

  const handleGameFinish = (score: number) => {
    if (!user) return;
    const pointsEarned = Math.floor(score / 10);
    setUser(prev => prev ? ({ ...prev, points: prev.points + pointsEarned }) : null);
    setView(ViewState.DASHBOARD);
  };

  const handleRecipeComplete = () => {
      if(!user) return;
      setUser(prev => prev ? ({ ...prev, points: prev.points + 50 }) : null);
      alert("Delicious! You earned 50 points for cooking this meal.");
      setView(ViewState.DASHBOARD);
  };

  const handleChallengeComplete = (challenge: Challenge) => {
    if (!user) return;
    
    // Calculate new badges
    let newBadges = [...user.badges];
    const newPoints = user.points + challenge.points;
    
    if (newPoints >= 500 && !newBadges.includes('Sous Chef')) newBadges.push('Sous Chef');
    if (newPoints >= 1000 && !newBadges.includes('Master Chef')) newBadges.push('Master Chef');
    if (!newBadges.includes('Action Taker')) newBadges.push('Action Taker');

    setUser({
        ...user,
        points: newPoints,
        completedChallenges: [...user.completedChallenges, challenge.id],
        badges: newBadges
    });
  };

  // Helper to open chat from anywhere
  const openChatWithContext = (message: string) => {
      setChatInitialMessage(message);
      setIsChatOpen(true);
  };

  // Auth Flow Render
  if (view === ViewState.AUTH) {
    return <Auth onLogin={handleLogin} />;
  }

  // Profile Setup Render
  if (view === ViewState.PROFILE_SETUP) {
    return <ProfileSetup initialIdentifier={authIdentifier} onComplete={handleProfileComplete} />;
  }

  // Main App Layout
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col xl:flex-row">
      
      {/* Desktop Sidebar Navigation (Visible on Large Desktop Screens only) */}
      {view !== ViewState.GAME && (
        <aside className="hidden xl:flex flex-col w-64 bg-white border-r border-gray-200 h-screen sticky top-0 z-30 shrink-0">
          <div className="p-6 flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-lg text-white">
              <ChefHat size={24} />
            </div>
            <span className="font-bold text-xl text-gray-800">CookMaster</span>
          </div>
          
          <div className="flex-1 px-4 py-4">
            <Navigation currentView={view} onChangeView={setView} isDesktop={true} />
          </div>

          {user && (
            <div className="p-4 border-t border-gray-100">
               <div className="flex items-center gap-3 mb-4">
                  <img src={user.avatar} alt="Profile" className="w-10 h-10 rounded-full bg-gray-200 object-cover" />
                  <div className="overflow-hidden">
                    <p className="font-bold text-sm truncate">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.points} Points</p>
                  </div>
               </div>
               <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 transition w-full px-2"
               >
                 <LogOut size={16} /> Sign Out
               </button>
            </div>
          )}
        </aside>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 relative ${view === ViewState.GAME ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>
        <div className="max-w-7xl mx-auto w-full h-full">
          
          {view === ViewState.DASHBOARD && user && (
            <Dashboard 
              user={user} 
              onSelectRecipe={handleSelectRecipe} 
              onUnlockRecipe={handleUnlockRecipe}
              onOpenChat={openChatWithContext}
            />
          )}

          {view === ViewState.CHALLENGES && user && (
            <Challenges 
                user={user} 
                onCompleteChallenge={handleChallengeComplete}
            />
          )}

          {view === ViewState.RECIPE_DETAIL && selectedRecipe && (
            <RecipeDetail 
                recipe={selectedRecipe} 
                onBack={() => setView(ViewState.DASHBOARD)}
                onComplete={handleRecipeComplete}
            />
          )}

          {view === ViewState.GAME && (
            <Game onFinish={handleGameFinish} onClose={() => setView(ViewState.DASHBOARD)} />
          )}

          {view === ViewState.PROFILE_VIEW && user && (
            <div className="p-6 pt-12 md:p-12 min-h-screen bg-white max-w-2xl mx-auto shadow-sm pb-28 xl:pb-12">
                <div className="flex flex-col items-center mb-8">
                    <img src={user.avatar} alt="Profile" className="w-24 h-24 rounded-full mb-4 border-4 border-orange-100 object-cover" />
                    <h2 className="text-2xl font-bold">{user.name}</h2>
                    <p className="text-gray-500">{user.email}</p>
                </div>
                
                <div className="bg-orange-50 p-6 rounded-2xl mb-6 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Total Points</p>
                        <p className="text-3xl font-bold text-orange-600">{user.points}</p>
                    </div>
                    <Award size={40} className="text-orange-500" />
                </div>

                {/* Badges Section */}
                <div className="mb-6">
                    <h3 className="font-bold text-gray-800 mb-3">Earned Badges</h3>
                    <div className="flex flex-wrap gap-2">
                        {user.badges && user.badges.length > 0 ? (
                            user.badges.map(badge => (
                                <div key={badge} className="bg-yellow-50 text-yellow-800 px-3 py-1.5 rounded-lg text-sm font-bold border border-yellow-100 flex items-center gap-2">
                                    <ShieldCheck size={14} /> {badge}
                                </div>
                            ))
                        ) : (
                            <span className="text-gray-400 text-sm">Complete challenges to earn badges!</span>
                        )}
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="font-bold text-gray-800">Dietary Preferences</h3>
                    <div className="flex flex-wrap gap-2">
                        {user.preferences.length > 0 ? (
                          user.preferences.map(p => (
                              <span key={p} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600">{p}</span>
                          ))
                        ) : (
                          <span className="text-gray-400 text-sm">No preferences selected</span>
                        )}
                    </div>
                </div>

                <button 
                  onClick={handleLogout}
                  className="mt-12 w-full py-3 border border-red-100 text-red-500 rounded-xl hover:bg-red-50 transition flex items-center justify-center gap-2"
                >
                  <LogOut size={18} /> Sign Out
                </button>
            </div>
          )}

          {/* Floating Chat Bot - Now Controlled by App State */}
          {(view === ViewState.DASHBOARD || view === ViewState.PROFILE_VIEW || view === ViewState.RECIPE_DETAIL || view === ViewState.CHALLENGES) && (
            <ChatBot 
                isOpen={isChatOpen}
                onOpen={() => setIsChatOpen(true)}
                onClose={() => setIsChatOpen(false)}
                initialMessage={chatInitialMessage}
            />
          )}

        </div>
      </main>

      {/* Mobile/Tablet Bottom Navigation (Visible on screens smaller than XL) */}
      {view !== ViewState.RECIPE_DETAIL && view !== ViewState.GAME && (
        <div className="xl:hidden">
          <Navigation currentView={view} onChangeView={setView} isDesktop={false} />
        </div>
      )}
    </div>
  );
};

export default App;