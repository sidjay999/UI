import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, Mail, User, Check, ArrowRight, Sparkles, Shield, Zap, Star } from 'lucide-react';

const baseUrl = 'http://localhost:8000/api/users/';

// Built-in components for the signup page
const Header = () => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-white/20">
    <div className="container mx-auto px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold">
          <span className="bg-gradient-to-r from-purple-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
            InterXAI
          </span>
        </div>
        <nav className="hidden md:flex space-x-6">
          <button className="text-slate-600 hover:text-purple-600 transition-colors">Home</button>
          <button className="text-slate-600 hover:text-purple-600 transition-colors">Login</button>
        </nav>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-slate-900 text-white py-8">
    <div className="container mx-auto px-4 text-center">
      <p>&copy; 2024 InterXAI. All rights reserved.</p>
    </div>
  </footer>
);

const NotificationMessage = ({ message, messageType }) => {
  if (!message) return null;
  
  const bgColor = messageType === 'error' ? 'bg-red-500' : 
                  messageType === 'success' ? 'bg-green-500' : 'bg-blue-500';
  
  return (
    <div className={`fixed top-4 right-4 z-50 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg animate-bounce`}>
      {message}
    </div>
  );
};

// Custom animated background particles
const ParticleField = () => {
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.3 + 0.1,
    }));
    setParticles(newParticles);
    
    const interval = setInterval(() => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        x: (particle.x + particle.speedX + 100) % 100,
        y: (particle.y + particle.speedY + 100) % 100,
      })));
    }, 100);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-r from-purple-400 to-blue-400 animate-pulse"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
          }}
        />
      ))}
    </div>
  );
};

// Floating geometric shapes
const FloatingShape = ({ delay = 0, shape = 'circle', size = 'w-8 h-8', position = 'top-1/4 left-1/4' }) => {
  const shapeStyles = {
    circle: 'rounded-full',
    triangle: 'triangle-shape',
    square: 'rotate-45',
    diamond: 'rotate-45 rounded-sm',
  };

  return (
    <div
      className={`absolute ${position} ${size} ${shapeStyles[shape]} bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10`}
      style={{
        animation: `float ${6 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        filter: 'drop-shadow(0 0 10px rgba(99, 102, 241, 0.3))',
      }}
    />
  );
};

// Animated gradient text
const GradientText = ({ children, className = '' }) => (
  <span className={`bg-gradient-to-r from-purple-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent ${className}`}>
    {children}
  </span>
);

// Enhanced input field component
const AnimatedInput = ({ 
  icon: Icon, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  onFocus, 
  onBlur, 
  focused, 
  error, 
  showToggle = false, 
  showPassword = false, 
  onTogglePassword 
}) => {
  return (
    <div className="relative group mb-4">
      <div className="relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 transition-all duration-300 group-hover:text-purple-500">
          <Icon 
            className={`w-5 h-5 transition-all duration-300 ${focused ? 'text-purple-500 scale-110' : ''}`}
            style={{
              filter: focused ? 'drop-shadow(0 0 8px rgba(99, 102, 241, 0.6))' : 'none',
            }}
          />
        </div>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className={`w-full pl-10 ${showToggle ? 'pr-10' : ''} py-3 bg-white/90 backdrop-blur-sm border-2 border-slate-200 rounded-lg text-slate-700 placeholder-slate-400 transition-all duration-300 hover:border-slate-300 focus:outline-none focus:ring-0 ${
            focused ? 'border-purple-400 shadow-lg shadow-purple-500/25 bg-white' : ''
          } ${error ? 'border-red-400 shadow-lg shadow-red-500/25' : ''}`}
          style={{
            backdropFilter: 'blur(10px)',
          }}
        />
        
        {showToggle && (
          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-purple-500 transition-all duration-300"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
        
        {/* Animated border */}
        {focused && (
          <div 
            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 animate-pulse"
            style={{
              width: '100%',
              animation: 'borderGlow 2s ease-in-out infinite',
            }}
          />
        )}
      </div>
      
      {error && (
        <div className="mt-2 text-red-500 text-sm flex items-center space-x-1 animate-bounce">
          <span className="text-xs">⚠</span>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

// Email Verification Component
const EmailVerification = ({ 
  email, 
  verificationCode, 
  setVerificationCode, 
  handleVerifyEmail, 
  handleResendCode, 
  setVerificationMode, 
  isLoading,
  focusedField,
  setFocusedField 
}) => (
  <div className="text-center">
    <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
      <Mail className="w-8 h-8 text-white" />
    </div>
    
    <h2 className="text-3xl font-bold mb-4">
      <GradientText>Verify Your Email</GradientText>
    </h2>
    
    <p className="text-slate-600 mb-6">
      We've sent a verification code to <strong>{email}</strong>
    </p>
    
    <AnimatedInput
      icon={Shield}
      type="text"
      placeholder="Enter verification code"
      value={verificationCode}
      onChange={(e) => setVerificationCode(e.target.value)}
      onFocus={() => setFocusedField('verification')}
      onBlur={() => setFocusedField(null)}
      focused={focusedField === 'verification'}
    />
    
    <div className="space-y-3">
      <button
        onClick={handleVerifyEmail}
        disabled={isLoading}
        className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Verifying...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <span>Verify Email</span>
            <Check className="w-5 h-5" />
          </div>
        )}
      </button>
      
      <button
        onClick={handleResendCode}
        disabled={isLoading}
        className="w-full py-2 text-purple-600 hover:text-blue-600 transition-colors font-medium"
      >
        Resend Code
      </button>
      
      <button
        onClick={() => setVerificationMode(false)}
        className="w-full py-2 text-slate-500 hover:text-slate-700 transition-colors"
      >
        Back to Sign Up
      </button>
    </div>
  </div>
);

// Main SignUp Component
const EnhancedSignUp = () => {
  // State management
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [verificationMode, setVerificationMode] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationId, setVerificationId] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [mounted, setMounted] = useState(false);
  
  // Mock navigation function - replace with your routing solution
  const navigate = (path) => {
    console.log(`Navigating to: ${path}`);
    // In a real app, you would use your routing solution here
    // For example: window.location.href = path;
  };

  useEffect(() => {
    setIsVisible(true);
    setMounted(true);
  }, []);

  const showMessage = (msg, type = 'info') => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 5000);
  };

  const handleSignUp = async () => {
    if (password !== confirmPassword) {
      showMessage('Passwords do not match', 'error');
      return;
    }

    if (!username || !email || !password) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${baseUrl}register/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          email,
          password,
          password_confirm: confirmPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setVerificationId(data.verification_id);
        setVerificationMode(true);
        showMessage('Verification code sent to your email!', 'success');
      } else {
        console.log('Registration error:', data);
        showMessage(data.error || JSON.stringify(data.errors) || 'Registration failed', 'error');
      }
    } catch (error) {
      showMessage('Server error during signup', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyEmail = async () => {
    if (!verificationCode) {
      showMessage('Please enter verification code', 'error');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${baseUrl}verify-email/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          verification_code: verificationCode,
          verification_id: verificationId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        showMessage('Account created successfully! Redirecting...', 'success');
        
        localStorage.setItem("authToken", data.token);
        sessionStorage.setItem("email", email);
        sessionStorage.setItem("password", password);
        
        setTimeout(() => {
          navigate('/profile-setup');
        }, 1500);

        setVerificationMode(false);
        setUsername('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setVerificationCode('');
        setVerificationId('');
      } else {
        showMessage(data.error || 'Verification failed', 'error');
      }
    } catch (error) {
      showMessage('Server error during verification', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    setIsLoading(true);

    try {
      const response = await fetch(`${baseUrl}resend-code/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          type: 'registration',
        }),
      });

      if (response.ok) {
        showMessage('Verification code resent!', 'success');
      } else {
        showMessage('Failed to resend code', 'error');
      }
    } catch (error) {
      showMessage('Server error', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <>
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(90deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
          75% { transform: translateY(-15px) rotate(270deg); }
        }
        
        @keyframes borderGlow {
          0%, 100% { box-shadow: 0 0 5px rgba(99, 102, 241, 0.5); }
          50% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.8), 0 0 30px rgba(99, 102, 241, 0.4); }
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        .triangle-shape {
          clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
        }
      `}</style>
      
      <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-white relative overflow-hidden">
        {/* Animated particle background */}
        <ParticleField />
        
        {/* Floating geometric shapes */}
        <FloatingShape delay={0} shape="circle" size="w-16 h-16" position="top-10 left-10" />
        <FloatingShape delay={1} shape="triangle" size="w-12 h-12" position="top-1/4 right-20" />
        <FloatingShape delay={2} shape="square" size="w-8 h-8" position="top-1/2 left-16" />
        <FloatingShape delay={3} shape="diamond" size="w-10 h-10" position="top-3/4 right-16" />
        <FloatingShape delay={4} shape="circle" size="w-6 h-6" position="top-1/3 left-1/3" />

        {/* Enhanced grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* Subtle background gradients */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-60 h-60 rounded-full bg-gradient-to-br from-purple-200/30 to-blue-200/30 blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-gradient-to-br from-blue-200/30 to-indigo-200/30 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-gradient-to-br from-purple-100/20 to-blue-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <Header />

        <div className="container mx-auto px-4 relative z-10 pt-32 pb-20">
          <div className="max-w-md mx-auto">
            <div className={`bg-white/85 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/20 relative transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              
              {/* Floating sparkles around form */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                  style={{
                    top: `${10 + Math.random() * 80}%`,
                    left: `${5 + Math.random() * 90}%`,
                    animation: `sparkle ${2 + Math.random() * 3}s infinite`,
                    animationDelay: `${Math.random() * 2}s`,
                  }}
                />
              ))}
              
              {/* Animated background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-2xl animate-pulse" />
              
              <div className="relative">
                {verificationMode ? (
                  <EmailVerification
                    email={email}
                    verificationCode={verificationCode}
                    setVerificationCode={setVerificationCode}
                    handleVerifyEmail={handleVerifyEmail}
                    handleResendCode={handleResendCode}
                    setVerificationMode={setVerificationMode}
                    isLoading={isLoading}
                    focusedField={focusedField}
                    setFocusedField={setFocusedField}
                  />
                ) : (
                  <div className="text-center">
                    {/* Header */}
                    <div className="mb-8">
                      <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-2xl font-bold text-white">IX</span>
                      </div>
                      
                      <h1 className="text-4xl font-bold mb-4">
                        <GradientText>Join InterXAI</GradientText>
                      </h1>
                      
                      <p className="text-slate-600 text-lg">
                        Start your journey to interview success
                      </p>
                      
                      {/* Animated underline */}
                      <div className="mt-4 mx-auto w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-pulse" />
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-4 text-left">
                      <AnimatedInput
                        icon={User}
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        onFocus={() => setFocusedField('username')}
                        onBlur={() => setFocusedField(null)}
                        focused={focusedField === 'username'}
                      />

                      <AnimatedInput
                        icon={Mail}
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        focused={focusedField === 'email'}
                      />

                      <AnimatedInput
                        icon={Lock}
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField(null)}
                        focused={focusedField === 'password'}
                        showToggle
                        showPassword={showPassword}
                        onTogglePassword={() => setShowPassword(!showPassword)}
                      />

                      <AnimatedInput
                        icon={Lock}
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        onFocus={() => setFocusedField('confirmPassword')}
                        onBlur={() => setFocusedField(null)}
                        focused={focusedField === 'confirmPassword'}
                        showToggle
                        showPassword={showConfirmPassword}
                        onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={handleSignUp}
                      disabled={isLoading}
                      className="group relative w-full mt-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-lg rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                      style={{
                        boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)',
                      }}
                    >
                      {/* Button background animation */}
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Button content */}
                      <div className="relative flex items-center justify-center space-x-2">
                        {isLoading ? (
                          <>
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Creating Account...</span>
                          </>
                        ) : (
                          <>
                            <span>Create Account</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </div>
                    </button>

                    {/* Login Link */}
                    <div className="mt-6 text-center">
                      <p className="text-slate-600 mb-2">
                        Already have an account?
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('/login')}
                        className="text-purple-600 hover:text-blue-600 transition-colors font-semibold text-lg relative group"
                      >
                        Sign In
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-300" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <Footer />
        <NotificationMessage message={message} messageType={messageType} />
      </div>
    </>
  );
};

export default EnhancedSignUp;