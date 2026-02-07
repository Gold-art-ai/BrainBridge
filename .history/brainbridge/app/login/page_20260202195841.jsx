"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function SignUpPage() {
  // State to track errors
  const [errors, setErrors] = useState<{ [key: string]: boolean }>({});
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSignUp = () => {
    const newErrors: { [key: string]: boolean } = {};
    
    // Simple check: is the field empty?
    Object.keys(formData).forEach((key) => {
      if (!formData[key as keyof typeof formData]) {
        newErrors[key] = true;
      }
    });

    // Password match check
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = true;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Account Created! (Or redirecting...)");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    setFormData({ ...formData, [field]: e.target.value });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: false });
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
        
        .error-ring { 
          border-color: #ef4444 !important; 
          box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1) !important;
          background-color: #fffafb !important;
        }

        /* Previous animations keep working */
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        @keyframes pulse-glow { 0%, 100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 0.8; transform: scale(1.1); } }
        .login-right-bg { background-color: #0B0A5D; background-image: radial-gradient(at 0% 0%, hsla(241, 74%, 54%, 1) 0, transparent 50%), radial-gradient(at 100% 100%, hsla(241, 74%, 20%, 1) 0, transparent 50%); position: relative; }
        .bg-glow { position: absolute; width: 400px; height: 400px; background: radial-gradient(circle, rgba(58, 56, 222, 0.4) 0%, transparent 70%); border-radius: 50%; filter: blur(60px); animation: pulse-glow 8s infinite ease-in-out; }
        .btn-gradient { background: linear-gradient(90deg, #08075C, #3A38DE); }
        .card-white { background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.2); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4); animation: float 6s infinite ease-in-out; }
      `}} />

      <div className="min-h-screen flex flex-col lg:flex-row font-sans bg-white">
        
        {/* LEFT SIDE: FORM */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-20 py-12 lg:py-16">
          <h1 className="text-3xl font-bold mb-6 bg-clip-text text-transparent w-fit"
            style={{ fontFamily: "'Playpen Sans', cursive", backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
            BrainBridge
          </h1>

          <h2 className="text-3xl sm:text-4xl font-semibold mb-2 text-[#0b0a5d]">Create an account</h2>
          <p className="text-sm text-gray-500 mb-8">
            Already have an account? <Link href="/login" className="text-blue-700 cursor-pointer underline font-medium">Login</Link>
          </p>

          <div className="flex flex-col max-w-lg">
            {/* Username */}
            <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Username</label>
            <input 
              type="text" 
              onChange={(e) => handleChange(e, 'username')}
              className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 mb-4 outline-none transition-all ${errors.username ? 'error-ring animate-shake' : 'focus:ring-2 focus:ring-indigo-300'}`} 
            />

            {/* Name Row */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="flex-1">
                <label className="text-sm mb-1 text-gray-600 font-medium ml-1">First name</label>
                <input 
                  type="text" 
                  onChange={(e) => handleChange(e, 'firstName')}
                  className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 outline-none transition-all ${errors.firstName ? 'error-ring animate-shake' : 'focus:ring-2 focus:ring-indigo-300'}`} 
                />
              </div>
              <div className="flex-1">
                <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Last name</label>
                <input 
                  type="text" 
                  onChange={(e) => handleChange(e, 'lastName')}
                  className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 outline-none transition-all ${errors.lastName ? 'error-ring animate-shake' : 'focus:ring-2 focus:ring-indigo-300'}`} 
                />
              </div>
            </div>

            {/* Email */}
            <label className="text-sm mb-1 text-gray-600 font-medium ml-1">E-mail</label>
            <input 
              type="email" 
              onChange={(e) => handleChange(e, 'email')}
              className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 mb-4 outline-none transition-all ${errors.email ? 'error-ring animate-shake' : 'focus:ring-2 focus:ring-indigo-300'}`} 
            />

            {/* Password */}
            <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Password</label>
            <div className="relative mb-4">
              <input 
                type="password" 
                onChange={(e) => handleChange(e, 'password')}
                className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 outline-none transition-all ${errors.password ? 'error-ring animate-shake' : 'focus:ring-2 focus:ring-indigo-300'}`} 
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"><i className="fa-solid fa-eye"></i></button>
            </div>

            {/* Confirm Password */}
            <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Confirm Password</label>
            <div className="relative mb-6">
              <input 
                type="password" 
                onChange={(e) => handleChange(e, 'confirmPassword')}
                className={`w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 outline-none transition-all ${errors.confirmPassword ? 'error-ring animate-shake' : 'focus:ring-2 focus:ring-indigo-300'}`} 
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"><i className="fa-solid fa-eye"></i></button>
            </div>

            <button 
              onClick={handleSignUp}
              className="btn-gradient text-white py-3.5 rounded-full font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95 hover:brightness-110"
            >
              Create Account
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: GLASS CONTENT (Matches Login) */}
        <div className="hidden lg:flex w-1/2 relative login-right-bg overflow-hidden flex-col items-center justify-center py-20 px-10">
          <div className="bg-glow top-[-10%] right-[-10%]"></div>
          <div className="bg-glow bottom-[-10%] left-[-10%]" style={{ animationDelay: '-4s' }}></div>

          <div className="relative z-20 card-white p-10 w-full max-w-[480px] rounded-[2.5rem] flex items-center gap-8">
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-6 bg-clip-text text-transparent leading-tight"
                style={{ backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
                Build. Showcase. <br /> Connect.
              </h3>
              <p className="text-sm text-[#3A38DE] font-semibold mb-8 leading-relaxed">
                A developer hub for showcasing projects and connecting with collaborators and enterprises.
              </p>
              <button className="btn-gradient text-white px-8 py-2.5 rounded-full text-xs font-bold shadow-xl">
                Learn more
              </button>
            </div>
            <div className="w-32 h-32 bg-gradient-to-br from-white to-gray-100 rounded-3xl flex items-center justify-center shadow-inner border border-white">
               <i className="fa-solid fa-code text-5xl text-indigo-200"></i>
            </div>
          </div>

          <div className="mt-20 text-center z-20">
            <p className="text-white text-3xl font-bold tracking-tight">
              A growing hub for <span className="text-indigo-300 italic font-medium">developers</span>
            </p>
            <div className="flex justify-center gap-3 mt-8">
               <span className="w-10 h-1.5 bg-white rounded-full"></span>
               <span className="w-2 h-1.5 bg-white/20 rounded-full"></span>
               <span className="w-2 h-1.5 bg-white/20 rounded-full"></span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}