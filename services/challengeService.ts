import { Challenge } from '../types';

export const DAILY_CHALLENGES: Challenge[] = [
  {
    id: 'c1',
    title: 'Morning Boost',
    description: 'Start your day right! Prepare a healthy breakfast containing oats or fruits in under 15 minutes.',
    type: 'Daily',
    difficulty: 'Easy',
    points: 50,
    image: 'https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&w=800&q=80',
    expiresIn: '8 hrs'
  },
  {
    id: 'c2',
    title: 'The Perfect Omelette',
    description: 'Cook a fluffy omelette without breaking it. Presentation counts! Take a clear photo.',
    type: 'Daily',
    difficulty: 'Medium',
    points: 75,
    image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80',
    expiresIn: '14 hrs'
  }
];

export const WEEKLY_CHALLENGES: Challenge[] = [
  {
    id: 'w1',
    title: 'Italian Masterclass',
    description: 'Cook a complete pasta dish from scratch. Store-bought sauce is forbidden! Show us your plating skills.',
    type: 'Weekly',
    difficulty: 'Hard',
    points: 200,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
    expiresIn: '4 days'
  },
  {
    id: 'w2',
    title: 'Vegan Delight',
    description: 'Prepare a 100% plant-based meal that even meat lovers would enjoy.',
    type: 'Weekly',
    difficulty: 'Medium',
    points: 150,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    expiresIn: '6 days'
  }
];

export const verifyChallengeSubmission = async (file: File): Promise<{success: boolean, feedback: string}> => {
    // Simulate AI analysis delay
    await new Promise((resolve) => setTimeout(resolve, 2500));
    
    // In a real app, we would send this to Gemini API (genai) for image analysis.
    // Here we simulate a successful verification.
    return {
        success: true,
        feedback: "Wow! That looks absolutely delicious. The texture looks perfect and the plating is professional. Verified!"
    };
};