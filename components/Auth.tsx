import React, { useState, useEffect } from 'react';
import { ChefHat, Mail, Phone, ArrowRight, Lock, Loader2, RefreshCw, Smartphone } from 'lucide-react';
import { sendEmailOtp, verifyEmailOtp, sendPhoneOtp, verifyPhoneOtp } from '../services/authService';

interface AuthProps {
  onLogin: (identifier: string) => void;
}

type AuthMethod = 'EMAIL' | 'PHONE';

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [method, setMethod] = useState<AuthMethod>('EMAIL');
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'INPUT' | 'OTP'>('INPUT');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Timer State
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    let timer: any;
    if (countdown > 0) {
      timer = setInterval(() => setCountdown(c => c - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  // Reset state when switching methods
  const switchMethod = (newMethod: AuthMethod) => {
    setMethod(newMethod);
    setIdentifier('');
    setOtp('');
    setStep('INPUT');
    setError('');
  };

  const validateInput = () => {
    if (method === 'EMAIL') {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
    } else {
        // Simple phone validation (allow digits, spaces, dashes, plus)
        return /^[\d\s\-+]{7,15}$/.test(identifier);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateInput()) {
      setError(method === 'EMAIL' ? 'Invalid email format' : 'Invalid phone number format');
      return;
    }
    
    setLoading(true);
    try {
      if (method === 'EMAIL') {
        await sendEmailOtp(identifier);
      } else {
        await sendPhoneOtp(identifier);
      }
      setStep('OTP');
      setCountdown(30); // 30s cooldown
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to send OTP. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      if (method === 'EMAIL') {
        await verifyEmailOtp(identifier, otp);
      } else {
        await verifyPhoneOtp(identifier, otp);
      }
      onLogin(identifier); // Success
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    if (countdown > 0) return;
    const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
    handleSendOtp(fakeEvent);
  };

  return (
    <div className="min-h-screen bg-orange-50 flex flex-col justify-center items-center p-4">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl w-full max-w-md animate-in fade-in zoom-in duration-300">
        <div className="flex justify-center mb-5">
          <div className="bg-orange-500 p-3 rounded-full text-white shadow-lg shadow-orange-200">
            <ChefHat size={40} />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-1">CookMaster</h1>
        <p className="text-center text-gray-500 mb-5 text-sm">Login to access recipes</p>

        {/* Method Toggle */}
        {step === 'INPUT' && (
            <div className="flex bg-gray-100 p-1 rounded-xl mb-5">
                <button 
                    onClick={() => switchMethod('EMAIL')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition ${method === 'EMAIL' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Mail size={16} /> Email
                </button>
                <button 
                    onClick={() => switchMethod('PHONE')}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition ${method === 'PHONE' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Smartphone size={16} /> Phone
                </button>
            </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        {step === 'INPUT' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {method === 'EMAIL' ? 'Email Address' : 'Phone Number'}
              </label>
              <div className="relative">
                <input
                  type={method === 'EMAIL' ? 'email' : 'tel'}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition text-gray-800"
                  placeholder={method === 'EMAIL' ? "chef@cookmaster.com" : "+1 (555) 000-0000"}
                  autoFocus
                />
                {method === 'EMAIL' ? (
                    <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
                ) : (
                    <Phone className="absolute left-3 top-3.5 text-gray-400" size={18} />
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !identifier}
              className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-gray-200"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Send OTP <ArrowRight size={20} /></>}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="text-center mb-2">
              <p className="text-sm text-gray-500">
                Enter the 6-digit code sent to <br/> <span className="font-semibold text-gray-800">{identifier}</span>
              </p>
            </div>
            
            <div>
              <div className="relative">
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition tracking-[0.5em] text-xl font-bold text-center"
                  placeholder="000000"
                  maxLength={6}
                  autoFocus
                />
                <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || otp.length < 6}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-orange-200"
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Verify & Login'}
            </button>
            
            <div className="flex items-center justify-between mt-4">
              <button
                type="button"
                onClick={() => setStep('INPUT')}
                className="text-gray-500 text-xs py-2 hover:text-gray-700 transition"
              >
                Change {method === 'EMAIL' ? 'email' : 'number'}
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={countdown > 0 || loading}
                className={`text-xs flex items-center gap-1 font-medium ${
                  countdown > 0 ? 'text-gray-400 cursor-not-allowed' : 'text-orange-600 hover:text-orange-700'
                }`}
              >
                 {countdown > 0 ? (
                   `Resend in ${countdown}s`
                 ) : (
                   <><RefreshCw size={12} /> Resend OTP</>
                 )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};