import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User as UserIcon, Store, Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import { motion } from 'framer-motion';

export default function Login() {
  const { sendLoginOtp, sendSignupOtp, verifyDualOtp, verificationStep, language } = useStore();
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState<'customer' | 'seller'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Seller fields
  const [businessName, setBusinessName] = useState('');
  const [businessId, setBusinessId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignup) {
        if (!name || !email || !password || !phone) {
          setError('Please fill all required fields');
          setLoading(false);
          return;
        }
        const result = sendSignupOtp({ name, email, password, role, phone });
        if (result.success) {
          setShowOtpInput(true);
        } else {
          setError(result.error || 'Signup failed');
        }
      } else {
        if (!email || !password) {
          setError('Please enter email and password');
          setLoading(false);
          return;
        }
        const result = sendLoginOtp(email, password, role);
        if (result.success) {
          setShowOtpInput(true);
        } else {
          setError(result.error || 'Login failed');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    const currentStep = verificationStep || 'email';
    const success = verifyDualOtp(otp, currentStep as 'email' | 'mobile');
    
    if (success) {
      setOtp(''); // Clear for next step
      if (currentStep === 'email' && isSignup) {
        // Transition will happen automatically via verificationStep change in store
        return;
      }
      
      // Verification completed
      if (isSignup && role === 'seller') {
        const { registerSeller, user: currentUser } = useStore.getState();
        if (currentUser) {
          registerSeller({ userId: currentUser.id, businessName, businessId, description: '' });
        }
        navigate('/seller');
      } else {
        navigate(role === 'seller' ? '/seller' : '/');
      }
    } else {
      setError(`Invalid ${currentStep} OTP. Please try again.`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1b2d] via-[#1a2d4a] to-[#0f1b2d] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <img src="/logo.png" alt="SmartCart" className="w-10 h-10 rounded-lg" />
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">SmartCart</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Role tabs */}
          <div className="flex">
            <button
              onClick={() => setRole('customer')}
              className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition ${
                role === 'customer' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <UserIcon size={18} /> {t('customerLogin', language)}
            </button>
            <button
              onClick={() => setRole('seller')}
              className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition ${
                role === 'seller' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Store size={18} /> {t('sellerLogin', language)}
            </button>
          </div>

          <form onSubmit={showOtpInput ? handleVerifyOtp : handleSubmit} className="p-6 space-y-4">
            <h2 className="text-xl font-bold text-gray-900">
              {showOtpInput 
                ? (verificationStep === 'email' ? 'Verify Email' : 'Verify Mobile') 
                : (isSignup ? t('signup', language) : t('login', language))}
            </h2>

            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                {error}
              </motion.div>
            )}

            {!showOtpInput ? (
              <>
                {isSignup && (
                  <div className="relative">
                    <UserIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text" value={name} onChange={e => setName(e.target.value)}
                      placeholder={t('name', language)}
                      className="w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-orange-300 outline-none"
                    />
                  </div>
                )}

                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder={t('email', language)}
                    className="w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-orange-300 outline-none"
                  />
                </div>

                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                    placeholder={t('password', language)}
                    className="w-full pl-10 pr-12 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-orange-300 outline-none"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {isSignup && (
                  <input
                    type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                    placeholder={t('phone', language)}
                    className="w-full px-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-orange-300 outline-none"
                  />
                )}

                {isSignup && role === 'seller' && (
                  <>
                    <input
                      type="text" value={businessName} onChange={e => setBusinessName(e.target.value)}
                      placeholder={t('businessName', language)}
                      className="w-full px-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-orange-300 outline-none"
                    />
                    <input
                      type="text" value={businessId} onChange={e => setBusinessId(e.target.value)}
                      placeholder={t('businessId', language)}
                      className="w-full px-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-orange-300 outline-none"
                    />
                  </>
                )}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold hover:from-orange-600 hover:to-amber-600 transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? 'Sending OTP...' : (isSignup ? t('signup', language) : t('login', language))} <ArrowRight size={18} />
                </button>

                <div className="text-center">
                  <button type="button" onClick={() => { setIsSignup(!isSignup); setError(''); }} className="text-sm text-orange-600 hover:underline">
                    {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
                  </button>
                </div>

                {!isSignup && (
                  <div className="p-3 bg-blue-50 rounded-lg text-xs text-blue-600">
                    <p className="font-medium">Demo Account:</p>
                    <p>Email: demo@smartcart.com | Password: demo123</p>
                  </div>
                )}
              </>
            ) : (
              <>
                <p className="text-sm text-gray-500 text-center mb-4">
                  We've sent a 6-digit OTP to verify your <span className="font-bold text-gray-900">{verificationStep === 'email' ? 'Email' : 'Mobile Number'}</span>
                </p>
                <p className="text-xs text-orange-600 text-center mb-4 font-medium">
                  {verificationStep === 'email' ? email : phone}
                </p>
                <div className="flex justify-center gap-2 mb-6">
                  <input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="000000"
                    className="w-full max-w-[12rem] text-center text-2xl font-bold tracking-[0.5em] py-3 border-2 border-orange-200 rounded-xl focus:border-orange-500 outline-none bg-orange-50"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-3.5 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 transition flex items-center justify-center gap-2"
                >
                  Verify & Continue <ArrowRight size={18} />
                </button>
                <button 
                  type="button" 
                  onClick={() => { setShowOtpInput(false); setOtp(''); }}
                  className="w-full text-center text-sm text-gray-500 hover:text-gray-700"
                >
                  Back to {isSignup ? 'Sign Up' : 'Login'}
                </button>
              </>
            )}
          </form>
        </div>
      </motion.div>
    </div>
  );
}
