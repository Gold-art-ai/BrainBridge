"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SignUpPage() {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    username: '', firstName: '', lastName: '', email: '', password: '', confirmPassword: ''
  });

  // Password requirements state
  const [requirements, setRequirements] = useState({
    length: false, upper: false, number: false, special: false
  });

  useEffect(() => {
    const pass = formData.password;
    setRequirements({
      length: pass.length >= 8,
      upper: /[A-Z]/.test(pass),
      number: /[0-9]/.test(pass),
      special: /[^A-Za-z0-9]/.test(pass)
    });
  }, [formData.password]);

  const handleSignUp = () => {
    let newErrors = {};
    
    // Strict Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) newErrors.email = "Email is required";
    else if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email format";

    // Required fields check
    ['username', 'firstName', 'lastName'].forEach(field => {
      if (!formData[field].trim()) newErrors[field] = "Required";
    });

    // Password match
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) alert("Account Ready!");
  };

  const handleChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: false }));
  };

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style dangerouslySetInnerHTML={{ __html: `
        /* Input Focus: Text turns black, background stays white */
        .input-field {
          background-color: #f9fafb;
          color: #9ca3af; 
          transition: all 0.2s ease;
        }
        .input-field:focus {
          color: #000000 !important; 
          background-color: #ffffff !important;
          border-color: #3A38DE !important;
          box-shadow: 0 4px 12px rgba(58, 56, 222, 0.08);
        }

        /* Right Side Mesh Background */
        .login-right-bg { 
          background-color: #08075C;
          position: relative;
          overflow: hidden;
        }

        .mesh-gradient {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: 
            radial-gradient(at 0% 0%, hsla(241, 74%, 54%, 1) 0px, transparent 55%),
            radial-gradient(at 100% 0%, hsla(280, 74%, 40%, 1) 0px, transparent 55%),
            radial-gradient(at 100% 100%, hsla(210, 74%, 30%, 1) 0px, transparent 55%),
            radial-gradient(at 0% 100%, hsla(241, 74%, 20%, 1) 0px, transparent 55%);
          filter: blur(60px);
          opacity: 0.8;
          z-index: 1;
        }

        .noise {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          opacity: 0.04;
          z-index: 2;
          pointer-events: none;
          background-image: url("https://grainy-gradients.vercel.app/noise.svg");
        }

        @keyframes blob-move {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, -60px) scale(1.1); }
        }

        .blob {
          position: absolute;
          width: 500px;
          height: 500px;
          background: rgba(58, 56, 222, 0.3);
          border-radius: 50%;
          filter: blur(80px);
          animation: blob-move 12s infinite alternate ease-in-out;
          z-index: 1;
        }

        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        .error-ring { border-color: #ef4444 !important; }
        .card-white { background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.2); z-index: 20; animation: float 6s infinite ease-in-out; }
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
            Already have an account? <Link href="/login" className="text-blue-700 underline font-medium">Login</Link>
          </p>

          <div className="flex flex-col max-w-lg">
            <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Username</label>
            <input type="text" value={formData.username} onChange={(e) => handleChange(e, 'username')}
              className={`input-field w-full border border-gray-200 rounded-xl px-4 py-3 mb-1 outline-none ${errors.username ? 'error-ring animate-shake' : ''}`} />
            
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <div className="flex-1">
                <label className="text-sm mb-1 text-gray-600 font-medium ml-1">First name</label>
                <input type="text" value={formData.firstName} onChange={(e) => handleChange(e, 'firstName')}
                  className={`input-field w-full border border-gray-200 rounded-xl px-4 py-3 outline-none ${errors.firstName ? 'error-ring' : ''}`} />
              </div>
              <div className="flex-1">
                <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Last name</label>
                <input type="text" value={formData.lastName} onChange={(e) => handleChange(e, 'lastName')}
                  className={`input-field w-full border border-gray-200 rounded-xl px-4 py-3 outline-none ${errors.lastName ? 'error-ring' : ''}`} />
              </div>
            </div>

            <label className="text-sm mb-1 text-gray-600 font-medium ml-1 mt-4">E-mail</label>
            <input type="email" value={formData.email} onChange={(e) => handleChange(e, 'email')}
              placeholder="name@email.com"
              className={`input-field w-full border border-gray-200 rounded-xl px-4 py-3 outline-none ${errors.email ? 'error-ring animate-shake' : ''}`} />
            {errors.email && <span className="text-[10px] text-red-500 font-bold ml-1 mt-1">{errors.email}</span>}

            <label className="text-sm mb-1 text-gray-600 font-medium ml-1 mt-4">Password</label>
            <input type="password" value={formData.password} onChange={(e) => handleChange(e, 'password')}
              className="input-field w-full border border-gray-200 rounded-xl px-4 py-3 outline-none" />
            
            {/* Detailed Password Feedback */}
            <div className="grid grid-cols-2 gap-2 mt-3 px-1">
              <Requirement label="8+ Characters" met={requirements.length} />
              <Requirement label="Uppercase" met={requirements.upper} />
              <Requirement label="One Number" met={requirements.number} />
              <Requirement label="Special Char" met={requirements.special} />
            </div>

            <label className="text-sm mb-1 text-gray-600 font-medium ml-1 mt-4">Confirm Password</label>
            <input type="password" value={formData.confirmPassword} onChange={(e) => handleChange(e, 'confirmPassword')}
              className={`input-field w-full border border-gray-200 rounded-xl px-4 py-3 mb-1 outline-none ${errors.confirmPassword ? 'error-ring animate-shake' : ''}`} />
            {errors.confirmPassword && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.confirmPassword}</span>}

            <button onClick={handleSignUp} className="btn-gradient text-white py-3.5 rounded-full font-bold shadow-lg mt-6 transition-all active:scale-95">
              Create Account
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: UPGRADED BACKGROUND */}
        <div className="hidden lg:flex w-1/2 relative login-right-bg flex-col items-center justify-center py-20 px-10">
          <div className="mesh-gradient"></div>
          <div className="noise"></div>
          <div className="blob top-[-5%] left-[-5%]"></div>
          <div className="blob bottom-[-5%] right-[-5%]" style={{ animationDelay: '-6s', background: 'rgba(147, 51, 234, 0.2)' }}></div>

          <div className="relative z-20 card-white p-10 w-full max-w-[480px] rounded-[2.5rem] flex items-center gap-8 shadow-2xl">
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-6 bg-clip-text text-transparent leading-tight" 
                  style={{ backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
                Build. Showcase. <br /> Connect.
              </h3>
              <p className="text-sm text-[#3A38DE] font-semibold mb-8 leading-relaxed">
                A developer hub for showcasing projects and connecting with collaborators and enterprises.
              </p>
              <button className="btn-gradient text-white px-8 py-2.5 rounded-full text-xs font-bold shadow-xl hover:scale-105 transition-transform">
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

function Requirement({ label, met }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-colors ${met ? 'bg-green-500' : 'bg-gray-200'}`}>
        {met && <i className="fa-solid fa-check text-[7px] text-white"></i>}
      </div>
      <span className={`text-[10px] font-bold ${met ? 'text-green-600' : 'text-gray-400'}`}>{label}</span>
    </div>
  );
}