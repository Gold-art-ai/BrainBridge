"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SignUpPage() {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: '', color: 'bg-gray-200' });

  // Real-time password strength checker
  useEffect(() => {
    const pass = formData.password;
    let score = 0;
    if (pass.length > 0) score++;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass) && /[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    const levels = [
      { label: '', color: 'bg-gray-200' },
      { label: 'Weak', color: 'bg-red-500' },
      { label: 'Fair', color: 'bg-orange-500' },
      { label: 'Good', color: 'bg-yellow-500' },
      { label: 'Strong', color: 'bg-green-500' },
    ];
    setPasswordStrength(levels[score]);
  }, [formData.password]);

  const handleSignUp = () => {
    let newErrors = {};
    
    // Check missing fields
    Object.keys(formData).forEach((key) => {
      if (!formData[key].trim()) {
        newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      }
    });

    // Email check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password match
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Strength requirement
    if (formData.password.length > 0 && formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Registration Successful!");
    }
  };

  const handleChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors((prev) => {
        const newState = { ...prev };
        delete newState[field];
        return newState;
      });
    }
  };

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        .error-ring { border-color: #ef4444 !important; box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important; }
        .success-ring { border-color: #22c55e !important; }
        .login-right-bg { background: #0B0A5D; position: relative; }
        .card-white { background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.2); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4); animation: float 6s infinite ease-in-out; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .btn-gradient { background: linear-gradient(90deg, #08075C, #3A38DE); }
      `}} />

      <div className="min-h-screen flex flex-col lg:flex-row font-sans bg-white">
        
        {/* LEFT SIDE: SIGN UP */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-20 py-12 lg:py-16">
          <h1 className="text-3xl font-bold mb-6 bg-clip-text text-transparent w-fit"
            style={{ fontFamily: "'Playpen Sans', cursive", backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
            BrainBridge
          </h1>

          <h2 className="text-3xl sm:text-4xl font-semibold mb-2 text-[#0b0a5d]">Create an account</h2>
          <p className="text-sm text-gray-500 mb-8">
            Already have an account? <Link href="/login" className="text-blue-700 underline font-medium">Login</Link>
          </p>

          <div className="flex flex-col max-w-lg">
            {/* Input Component Logic */}
            {[
              { label: 'Username', id: 'username', type: 'text' },
              { label: 'E-mail', id: 'email', type: 'email' }
            ].map((input) => (
              <div key={input.id} className="mb-4">
                <label className="text-sm mb-1 text-gray-600 font-medium ml-1">{input.label}</label>
                <input 
                  type={input.type} 
                  value={formData[input.id]}
                  onChange={(e) => handleChange(e, input.id)}
                  className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 outline-none transition-all ${errors[input.id] ? 'error-ring animate-shake' : 'focus:ring-2 focus:ring-indigo-300'}`} 
                />
                {errors[input.id] && <span className="text-[11px] text-red-500 ml-2 font-bold">{errors[input.id]}</span>}
              </div>
            ))}

            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              {['firstName', 'lastName'].map((name) => (
                <div key={name} className="flex-1">
                  <label className="text-sm mb-1 text-gray-600 font-medium ml-1">{name === 'firstName' ? 'First name' : 'Last name'}</label>
                  <input 
                    type="text" 
                    value={formData[name]}
                    onChange={(e) => handleChange(e, name)}
                    className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 outline-none transition-all ${errors[name] ? 'error-ring animate-shake' : 'focus:ring-2 focus:ring-indigo-300'}`} 
                  />
                </div>
              ))}
            </div>

            {/* Password with Strength Meter */}
            <div className="mb-4">
              <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Password</label>
              <input 
                type="password" 
                value={formData.password}
                onChange={(e) => handleChange(e, 'password')}
                className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 outline-none transition-all ${errors.password ? 'error-ring' : 'focus:ring-2 focus:ring-indigo-300'}`} 
              />
              {/* Strength Meter Bar */}
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full transition-all duration-500 ${passwordStrength.color}`} style={{ width: formData.password ? `${(passwordStrength.label === 'Strong' ? 100 : passwordStrength.label === 'Good' ? 75 : passwordStrength.label === 'Fair' ? 50 : 25)}%` : '0%' }}></div>
                </div>
                <span className={`text-[10px] font-bold uppercase ${passwordStrength.color.replace('bg-', 'text-')}`}>{passwordStrength.label}</span>
              </div>
              {errors.password && <span className="text-[11px] text-red-500 ml-2 font-bold">{errors.password}</span>}
            </div>

            <div className="mb-6">
              <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Confirm Password</label>
              <input 
                type="password" 
                value={formData.confirmPassword}
                onChange={(e) => handleChange(e, 'confirmPassword')}
                className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 outline-none transition-all ${errors.confirmPassword ? 'error-ring animate-shake' : 'focus:ring-2 focus:ring-indigo-300'}`} 
              />
              {errors.confirmPassword && <span className="text-[11px] text-red-500 ml-2 font-bold">{errors.confirmPassword}</span>}
            </div>

            <button onClick={handleSignUp} className="btn-gradient text-white py-3.5 rounded-full font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95 hover:brightness-110">
              Create Account
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: GLASS CONTENT */}
        <div className="hidden lg:flex w-1/2 relative login-right-bg overflow-hidden flex-col items-center justify-center py-20 px-10">
          <div className="relative z-20 card-white p-10 w-full max-w-[480px] rounded-[2.5rem] flex items-center gap-8">
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-6 bg-clip-text text-transparent leading-tight"
                style={{ backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
                Build. Showcase. <br /> Connect.
              </h3>
              <p className="text-sm text-[#3A38DE] font-semibold mb-8 leading-relaxed">
                Join our hub to showcase your latest projects.
              </p>
              <button className="btn-gradient text-white px-8 py-2.5 rounded-full text-xs font-bold shadow-xl">
                Learn more
              </button>
            </div>
            <div className="w-32 h-32 bg-gradient-to-br from-white to-gray-100 rounded-3xl flex items-center justify-center border border-white">
               <i className="fa-solid fa-code text-5xl text-indigo-200"></i>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}