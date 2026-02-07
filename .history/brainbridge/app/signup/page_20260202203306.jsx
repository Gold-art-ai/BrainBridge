"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SignUpPage() {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    username: '', firstName: '', lastName: '', email: '', password: '', confirmPassword: ''
  });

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
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) newErrors.email = "Email is required";
    else if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email format";

    ['username', 'firstName', 'lastName'].forEach(field => {
      if (!formData[field].trim()) newErrors[field] = "Required";
    });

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
        body { margin: 0; padding: 0; overflow-x: hidden; }

        /* Global Animated Background */
        .main-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #050424;
          position: relative;
          padding: 20px;
        }

        .mesh-bg {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background: 
            radial-gradient(circle at 0% 0%, hsla(241, 74%, 25%, 1) 0%, transparent 50%),
            radial-gradient(circle at 100% 100%, hsla(280, 74%, 20%, 1) 0%, transparent 50%),
            radial-gradient(circle at 100% 0%, hsla(210, 74%, 15%, 1) 0%, transparent 50%);
          z-index: 1;
        }

        /* Abstract Tech Pattern Overlay */
        .tech-pattern {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background-image: url("https://www.transparenttextures.com/patterns/carbon-fibre.png");
          opacity: 0.15;
          z-index: 2;
          pointer-events: none;
        }

        /* Floating Blobs */
        .blob {
          position: absolute;
          width: 600px; height: 600px;
          background: rgba(58, 56, 222, 0.2);
          filter: blur(100px);
          border-radius: 50%;
          z-index: 3;
          animation: floatBlob 20s infinite alternate ease-in-out;
        }

        @keyframes floatBlob {
          0% { transform: translate(-10%, -10%) scale(1); }
          100% { transform: translate(20%, 20%) scale(1.2); }
        }

        /* The Main Glass Card */
        .glass-card {
          position: relative;
          z-index: 10;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 2.5rem;
          width: 100%;
          max-width: 550px;
          padding: 3rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }

        .input-field {
          background-color: #f3f4f6;
          color: #6b7280;
          transition: all 0.2s ease;
        }
        .input-field:focus {
          color: #000000 !important;
          background-color: #ffffff !important;
          border-color: #3A38DE !important;
          box-shadow: 0 0 0 4px rgba(58, 56, 222, 0.1);
        }

        .btn-gradient {
          background: linear-gradient(90deg, #08075C, #3A38DE);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-gradient:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(58, 56, 222, 0.3);
        }

        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        .error-ring { border-color: #ef4444 !important; }
      `}} />

      <div className="main-container">
        {/* Background Effects */}
        <div className="mesh-bg"></div>
        <div className="tech-pattern"></div>
        <div className="blob" style={{ top: '-10%', left: '-10%' }}></div>
        <div className="blob" style={{ bottom: '-10%', right: '-10%', background: 'rgba(147, 51, 234, 0.15)' }}></div>

        {/* MODERN CARD */}
        <div className="glass-card">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-clip-text text-transparent inline-block"
              style={{ fontFamily: "'Playpen Sans', cursive", backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
              BrainBridge
            </h1>
            <h2 className="text-2xl font-bold text-[#0b0a5d] mt-2">Join the Community</h2>
            <p className="text-sm text-gray-500 mt-2">
              Start showcasing your developer journey today.
            </p>
          </div>

          <div className="space-y-4">
            {/* Username */}
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Username</label>
              <input type="text" value={formData.username} onChange={(e) => handleChange(e, 'username')}
                className={`input-field w-full border border-gray-200 rounded-2xl px-5 py-3.5 outline-none ${errors.username ? 'error-ring animate-shake' : ''}`} />
            </div>
            
            {/* Name Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">First Name</label>
                <input type="text" value={formData.firstName} onChange={(e) => handleChange(e, 'firstName')}
                  className={`input-field w-full border border-gray-200 rounded-2xl px-5 py-3.5 outline-none ${errors.firstName ? 'error-ring' : ''}`} />
              </div>
              <div className="flex-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Last Name</label>
                <input type="text" value={formData.lastName} onChange={(e) => handleChange(e, 'lastName')}
                  className={`input-field w-full border border-gray-200 rounded-2xl px-5 py-3.5 outline-none ${errors.lastName ? 'error-ring' : ''}`} />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
              <input type="email" value={formData.email} onChange={(e) => handleChange(e, 'email')}
                className={`input-field w-full border border-gray-200 rounded-2xl px-5 py-3.5 outline-none ${errors.email ? 'error-ring animate-shake' : ''}`} />
              {errors.email && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
              <input type="password" value={formData.password} onChange={(e) => handleChange(e, 'password')}
                className="input-field w-full border border-gray-200 rounded-2xl px-5 py-3.5 outline-none" />
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-3 px-1">
                <Requirement label="8+ Chars" met={requirements.length} />
                <Requirement label="Uppercase" met={requirements.upper} />
                <Requirement label="Number" met={requirements.number} />
                <Requirement label="Symbol" met={requirements.special} />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Confirm Password</label>
              <input type="password" value={formData.confirmPassword} onChange={(e) => handleChange(e, 'confirmPassword')}
                className={`input-field w-full border border-gray-200 rounded-2xl px-5 py-3.5 outline-none ${errors.confirmPassword ? 'error-ring animate-shake' : ''}`} />
              {errors.confirmPassword && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1">{errors.confirmPassword}</p>}
            </div>

            <button onClick={handleSignUp} className="btn-gradient w-full text-white py-4 rounded-2xl font-bold text-lg shadow-xl mt-4 active:scale-95">
              Create My Account
            </button>

            <p className="text-center text-sm text-gray-500 mt-6">
              Already a member? <Link href="/login" className="text-indigo-600 font-bold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function Requirement({ label, met }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all ${met ? 'bg-green-500 scale-110' : 'bg-gray-200'}`}>
        {met && <i className="fa-solid fa-check text-[7px] text-white"></i>}
      </div>
      <span className={`text-[10px] font-bold tracking-tight ${met ? 'text-green-600' : 'text-gray-400'}`}>{label}</span>
    </div>
  );
}