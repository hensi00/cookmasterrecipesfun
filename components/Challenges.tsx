import React, { useState } from 'react';
import { Clock, Flame, Award, Upload, CheckCircle, Loader2, Camera, ChevronRight } from 'lucide-react';
import { Challenge, User } from '../types';
import { DAILY_CHALLENGES, WEEKLY_CHALLENGES, verifyChallengeSubmission } from '../services/challengeService';

interface ChallengesProps {
  user: User;
  onCompleteChallenge: (challenge: Challenge) => void;
}

export const Challenges: React.FC<ChallengesProps> = ({ user, onCompleteChallenge }) => {
  const [activeTab, setActiveTab] = useState<'Daily' | 'Weekly'>('Daily');
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string>('');
  const [verificationStatus, setVerificationStatus] = useState<'IDLE' | 'VERIFYING' | 'SUCCESS'>('IDLE');

  const challenges = activeTab === 'Daily' ? DAILY_CHALLENGES : WEEKLY_CHALLENGES;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
      
      // Start verification process immediately for demo flow
      handleVerify(file);
    }
  };

  const handleVerify = async (file: File) => {
    setUploading(true);
    setVerificationStatus('VERIFYING');
    
    try {
        await verifyChallengeSubmission(file);
        setVerificationStatus('SUCCESS');
        setUploading(false);
    } catch (error) {
        setUploading(false);
        setVerificationStatus('IDLE');
        alert("Verification failed. Please try again.");
    }
  };

  const handleClaim = () => {
      if (selectedChallenge) {
          onCompleteChallenge(selectedChallenge);
          setSelectedChallenge(null);
          setPreview('');
          setVerificationStatus('IDLE');
      }
  };

  return (
    <div className="pb-24 pt-4 px-4 min-h-screen xl:pb-12">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Cooking Challenges 🔥</h2>
        <p className="text-gray-500 text-sm">Cook, Upload, Earn Rewards!</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
        <button
          onClick={() => setActiveTab('Daily')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition ${activeTab === 'Daily' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500'}`}
        >
          Daily Tasks
        </button>
        <button
          onClick={() => setActiveTab('Weekly')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition ${activeTab === 'Weekly' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500'}`}
        >
          Weekly Quests
        </button>
      </div>

      {/* Challenge List - Grid on Tablet+ */}
      {!selectedChallenge ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {challenges.map(challenge => {
            const isCompleted = user.completedChallenges.includes(challenge.id);
            return (
              <div 
                key={challenge.id} 
                onClick={() => !isCompleted && setSelectedChallenge(challenge)}
                className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 transition ${isCompleted ? 'opacity-60 grayscale' : 'hover:shadow-md cursor-pointer'}`}
              >
                <img src={challenge.image} alt={challenge.title} className="w-24 h-24 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-800 truncate pr-2">{challenge.title}</h3>
                    {isCompleted ? (
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1 shrink-0">
                            <CheckCircle size={12} /> Done
                        </span>
                    ) : (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1 shrink-0">
                            <Award size={12} /> {challenge.points} Pts
                        </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{challenge.description}</p>
                  
                  <div className="flex items-center gap-3 mt-3 text-xs font-medium text-gray-400">
                    <span className="flex items-center gap-1"><Clock size={12} /> {challenge.expiresIn} left</span>
                    <span className="flex items-center gap-1"><Flame size={12} className={challenge.difficulty === 'Hard' ? 'text-red-500' : 'text-orange-500'} /> {challenge.difficulty}</span>
                  </div>
                </div>
                {!isCompleted && (
                    <div className="flex items-center justify-center text-gray-300">
                        <ChevronRight size={20} />
                    </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Detailed View & Upload */
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden animate-in slide-in-from-right max-w-2xl mx-auto">
            <div className="h-48 relative">
                <img src={selectedChallenge.image} alt={selectedChallenge.title} className="w-full h-full object-cover" />
                <button 
                    onClick={() => setSelectedChallenge(null)}
                    className="absolute top-4 left-4 bg-white/30 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/50 transition"
                >
                   <ChevronRight size={24} className="rotate-180" />
                </button>
            </div>
            
            <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedChallenge.title}</h2>
                    <span className="bg-orange-100 text-orange-700 font-bold px-3 py-1 rounded-full text-sm">
                        {selectedChallenge.points} Pts
                    </span>
                </div>
                <p className="text-gray-600 mb-6">{selectedChallenge.description}</p>
                
                {/* Upload Section */}
                <div className="border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50 p-6 text-center transition hover:border-orange-300 relative">
                    {verificationStatus === 'SUCCESS' ? (
                        <div className="py-4 animate-in zoom-in">
                            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-green-200">
                                <CheckCircle size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-green-600 mb-1">Challenge Verified!</h3>
                            <p className="text-gray-500 text-sm mb-6">Great job! The dish looks amazing.</p>
                            <button 
                                onClick={handleClaim}
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-lg transition transform hover:scale-105"
                            >
                                Claim {selectedChallenge.points} Points
                            </button>
                        </div>
                    ) : verificationStatus === 'VERIFYING' ? (
                        <div className="py-8">
                            <Loader2 size={40} className="mx-auto text-orange-500 animate-spin mb-4" />
                            <h3 className="font-bold text-gray-800">AI Chef is analyzing...</h3>
                            <p className="text-xs text-gray-400 mt-2">Checking ingredients & presentation</p>
                        </div>
                    ) : (
                        <>
                            {preview ? (
                                <div className="mb-4 relative rounded-xl overflow-hidden h-48">
                                    <img src={preview} alt="Upload" className="w-full h-full object-cover" />
                                </div>
                            ) : (
                                <div className="mb-4">
                                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 text-orange-500">
                                        <Camera size={28} />
                                    </div>
                                    <p className="text-sm font-medium text-gray-700">Take a photo of your dish</p>
                                    <p className="text-xs text-gray-400">or upload from gallery</p>
                                </div>
                            )}
                            
                            <input 
                                type="file" 
                                accept="image/*" 
                                onChange={handleFileChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                disabled={verificationStatus !== 'IDLE'}
                            />
                            
                            {!preview && (
                                <button className="pointer-events-none bg-gray-900 text-white px-6 py-2 rounded-full text-sm font-bold mt-2">
                                    Select Photo
                                </button>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};