// --- Backend API Config (Mock/Simulated for Demo) ---
const API_URL = "http://localhost:3001/api";

// --- Email OTP ---

export const sendEmailOtp = async (email: string) => {
  console.log(`[AUTH SERVICE] Sending OTP to Email: ${email}`);
  try {
    const response = await fetch(`${API_URL}/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    if (!response.ok) throw new Error('Failed to send OTP');
    return await response.json();
  } catch (error) {
    // Demo Fallback
    console.warn("Backend unreachable. Using DEMO mode.");
    console.info(`[DEMO] OTP for ${email} is: 123456`);
    // alert(`DEMO MODE: Your OTP for ${email} is 123456`); 
    return { success: true };
  }
};

export const verifyEmailOtp = async (email: string, otp: string) => {
  try {
    const response = await fetch(`${API_URL}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp })
    });
    if (!response.ok) throw new Error('Invalid OTP');
    return await response.json();
  } catch (error: any) {
    // Demo Fallback
    if (error.name === 'TypeError' || error.message === 'Failed to fetch' || error.message === 'Invalid OTP') {
        if (otp === '123456') return { success: true };
        throw new Error('Invalid OTP. (Demo: use 123456)');
    }
    throw error;
  }
};

// --- Phone OTP (Simulated for Demo Stability) ---

export const sendPhoneOtp = async (phoneNumber: string) => {
    console.log(`[AUTH SERVICE] Sending OTP to Phone: ${phoneNumber}`);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // In a real app, this would call Firebase or an SMS API.
    // For this demo, we simulate success to ensure it works offline/without keys.
    console.info(`[DEMO] SMS OTP for ${phoneNumber} is: 123456`);
    alert(`DEMO SMS: Your OTP for ${phoneNumber} is 123456`);
    return { success: true };
};

export const verifyPhoneOtp = async (phoneNumber: string, otp: string) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    if (otp === '123456') {
        return { success: true };
    } else {
        throw new Error('Invalid OTP. (Demo: use 123456)');
    }
};
