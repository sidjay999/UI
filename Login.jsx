import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';

const OwlMascot = ({ showPassword, isPasswordFocused }) => (
  <div className="mb-8">
    <svg
      width="120"
      height="120"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-lg"
    >
      {/* Owl Head */}
      <circle cx="100" cy="100" r="75" fill="#8B5CF6" stroke="#6D28D9" strokeWidth="3" />
      <circle cx="100" cy="100" r="70" fill="url(#owlGradient)" />
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="owlGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="specsFog" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
        </linearGradient>
      </defs>
      
      {/* Ears */}
      <polygon points="45,45 65,25 75,55" fill="#8B5CF6" stroke="#6D28D9" strokeWidth="2" />
      <polygon points="155,45 135,25 125,55" fill="#8B5CF6" stroke="#6D28D9" strokeWidth="2" />
      
      {/* Spectacles Frame */}
      <circle cx="75" cy="90" r="25" stroke="#374151" strokeWidth="3" fill="rgba(255,255,255,0.1)" />
      <circle cx="125" cy="90" r="25" stroke="#374151" strokeWidth="3" fill="rgba(255,255,255,0.1)" />
      <line x1="100" y1="90" x2="100" y2="90" stroke="#374151" strokeWidth="3" />
      
      {/* Fogged Glasses Effect when password is hidden */}
      {!showPassword && isPasswordFocused && (
        <>
          <circle cx="75" cy="90" r="23" fill="url(#specsFog)" opacity="0.8" />
          <circle cx="125" cy="90" r="23" fill="url(#specsFog)" opacity="0.8" />
        </>
      )}
      
      {/* Eyes */}
      {showPassword ? (
        <>
          {/* Open Eyes - Alert and Watching */}
          <circle cx="75" cy="90" r="8" fill="#1F2937" />
          <circle cx="125" cy="90" r="8" fill="#1F2937" />
          <circle cx="77" cy="87" r="2" fill="white" />
          <circle cx="127" cy="87" r="2" fill="white" />
        </>
      ) : isPasswordFocused ? (
        <>
          {/* Squinting through fogged glasses */}
          <path d="M 67 90 Q 75 85 83 90" stroke="#1F2937" strokeWidth="2" fill="none" />
          <path d="M 117 90 Q 125 85 133 90" stroke="#1F2937" strokeWidth="2" fill="none" />
        </>
      ) : (
        <>
          {/* Closed/Relaxed Eyes */}
          <path d="M 67 90 Q 75 87 83 90" stroke="#1F2937" strokeWidth="3" fill="none" />
          <path d="M 117 90 Q 125 87 133 90" stroke="#1F2937" strokeWidth="3" fill="none" />
        </>
      )}
      
      {/* Beak */}
      <polygon points="95,110 105,110 100,125" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
      
      {/* Cheeks */}
      <circle cx="55" cy="110" r="8" fill="rgba(219, 39, 119, 0.3)" />
      <circle cx="145" cy="110" r="8" fill="rgba(219, 39, 119, 0.3)" />
    </svg>
  </div>
);

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    console.log('Login attempted with:', { email, password });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 relative overflow-hidden">
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200px 0; }
          100% { background-position: calc(200px + 100%) 0; }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        .animate-scale-in {
          animation: scaleIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }
        
        .glassmorphic {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.1));
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 25px 45px rgba(0, 0, 0, 0.1);
        }
        
        .input-field {
          background: rgba(255, 255, 255, 0.9);
          border: 2px solid transparent;
          background-clip: padding-box;
          color: #374151;
          padding: 1rem 1.25rem;
          border-radius: 1rem;
          width: 100%;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-size: 0.95rem;
        }
        
        .input-field:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.95);
          border: 2px solid transparent;
          background-image: linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)),
                           linear-gradient(135deg, #8B5CF6, #3B82F6);
          background-origin: border-box;
          background-clip: content-box, border-box;
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
          transform: translateY(-1px);
        }
        
        .input-field::placeholder {
          color: rgba(107, 114, 128, 0.7);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #8B5CF6, #3B82F6);
          color: white;
          font-weight: 600;
          padding: 1rem 2rem;
          border-radius: 1rem;
          border: none;
          cursor: pointer;
          width: 100%;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 1rem;
          position: relative;
          overflow: hidden;
        }
        
        .btn-primary:hover:not(:disabled) {
          box-shadow: 0 20px 40px rgba(139, 92, 246, 0.4);
          transform: translateY(-2px);
        }
        
        .btn-primary:active:not(:disabled) {
          transform: translateY(0);
        }
        
        .btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        
        .btn-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s;
        }
        
        .btn-primary:hover::before {
          left: 100%;
        }
        
        .floating-elements {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
        }
        
        .floating-shape {
          position: absolute;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1));
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Floating Background Elements */}
      <div className="floating-elements">
        <div className="floating-shape w-20 h-20 top-20 left-20" style={{ animationDelay: '0s' }} />
        <div className="floating-shape w-16 h-16 top-40 right-32" style={{ animationDelay: '2s' }} />
        <div className="floating-shape w-12 h-12 bottom-32 left-40" style={{ animationDelay: '4s' }} />
        <div className="floating-shape w-24 h-24 bottom-20 right-20" style={{ animationDelay: '1s' }} />
      </div>

      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-200 to-blue-200 opacity-40 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-200 to-purple-200 opacity-40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 flex min-h-screen">
        {/* Navigation Icon */}
        <div className="absolute top-6 left-6 z-20">
          <button 
            onClick={() => window.history.back()}
            className="flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 group"
            title="Go back to homepage"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700 group-hover:text-purple-600 transition-colors" />
          </button>
        </div>

        {/* Centered Login Form */}
        <div className="w-full flex items-center justify-center p-8">
          <div className="w-full max-w-md animate-scale-in">
            {/* Owl Mascot */}
            <div className="flex justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <OwlMascot showPassword={showPassword} isPasswordFocused={isPasswordFocused} />
            </div>

            {/* Enhanced Glassmorphic Container */}
            <div className="glassmorphic rounded-3xl p-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  Welcome Back
                </h2>
                <p className="text-gray-600">
                  Our owl friend is keeping watch over your login
                </p>
              </div>

              {/* Enhanced Form */}
              <div className="space-y-6">
                {/* Email Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field"
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-2 font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setIsPasswordFocused(true)}
                      onBlur={() => setIsPasswordFocused(false)}
                      className="input-field pr-12"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 text-gray-500 hover:text-purple-600 transition-colors rounded-lg hover:bg-purple-50"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-2 font-medium">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Forgot Password */}
                <div className="flex justify-end">
                  <a
                    href="#forgot-password"
                    className="text-sm font-medium text-purple-600 hover:text-blue-600 transition-colors hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>

                {/* Enhanced Login Button */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Signing you in...
                    </div>
                  ) : (
                    <>
                      Sign In Securely
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </div>

              {/* Sign Up Link */}
              <div className="text-center mt-8 pt-6 border-t border-gray-200">
                <p className="text-gray-600">
                  New to our platform?{' '}
                  <a
                    href="#signup"
                    className="font-semibold text-purple-600 hover:text-blue-600 transition-colors hover:underline"
                  >
                    Create your account
                  </a>
                </p>
              </div>
            </div>

            {/* Security Badge */}
            <div className="text-center mt-6 animate-fade-in" style={{ animationDelay: '0.8s' }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/40 backdrop-blur-sm rounded-full border border-white/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-gray-700">Secured with 256-bit encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}