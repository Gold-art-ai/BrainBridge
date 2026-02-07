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
        body { margin: 0; padding: 0; background: #ffffff; }

        /* Blueprint Grid Background */
        .page-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: 
            linear-gradient(#f0f0f0 1px, transparent 1px),
            linear-gradient(90deg, #f0f0f0 1px, transparent 1px);
          background-size: 45px 45px;
          position: relative;
          padding: 40px 20px;
          overflow: hidden;
        }

        /* Large Teal Arcs (Reference 2 Style) */
        .arc-overlay {
          position: absolute;
          width: 1000px;
          height: 1000px;
          border-radius: 50%;
          border: 85px solid rgba(154, 176, 220, 0.4);
          right: -15%;
          top: -10%;
          z-index: 1;
        }

        .arc-inner {
          position: absolute;
          width: 700px;
          height: 700px;
          border-radius: 50%;
          border: 45px solid rgba(204, 232, 231, 0.3);
          right: 5%;
          bottom: -5%;
          z-index: 1;
        }

        /* Glass Card */
        .glass-card {
          position: relative;
          z-index: 10;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          border-radius: 2.5rem;
          width: 100%;
          max-width: 580px;
          padding: 3rem;
          box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.08);
        }

        /* Input Interaction: Gray to Black text */
        .input-field {
          background-color: #f8fafc;
          color: #94a3b8; 
          transition: all 0.2s ease;
          border: 1px solid #e2e8f0;
        }
        .input-field:focus {
          color: #000000 !important;
          background-color: #ffffff !important;
          border-color: #08075C !important;
          box-shadow: 0 0 0 4px rgba(8, 7, 92, 0.06);
        }

        .btn-gradient {
          background: linear-gradient(90deg, #08075C, #3A38DE);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-gradient:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(8, 7, 92, 0.2);
        }

        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        .error-ring { border-color: #ef4444 !important; }
      `}} />

      <div className="page-wrapper">
        {/* Background Decorative Arcs */}
        <div className="arc-overlay"></div>
        <div className="arc-inner"></div>

        {/* CENTERED GLASS CARD */}
        <div className="glass-card">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-2 bg-clip-text text-transparent inline-block"
              style={{ fontFamily: "'Playpen Sans', cursive", backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
              BrainBridge
            </h1>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">Create an account</h2>
            <p className="text-sm text-gray-400 mt-2 font-medium">
              Already have an account? <Link href="/login" className="text-indigo-600 font-bold hover:underline">Login</Link>
            </p>
          </div>

          <div className="space-y-5">
            {/* Username */}
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Username</label>
              <input type="text" value={formData.username} onChange={(e) => handleChange(e, 'username')}
                className={`input-field w-full rounded-2xl px-5 py-3.5 outline-none ${errors.username ? 'error-ring animate-shake' : ''}`} />
            </div>
            
            {/* Name Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">First Name</label>
                <input type="text" value={formData.firstName} onChange={(e) => handleChange(e, 'firstName')}
                  className={`input-field w-full rounded-2xl px-5 py-3.5 outline-none ${errors.firstName ? 'error-ring' : ''}`} />
              </div>
              <div className="flex-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Last Name</label>
                <input type="text" value={formData.lastName} onChange={(e) => handleChange(e, 'lastName')}
                  className={`input-field w-full rounded-2xl px-5 py-3.5 outline-none ${errors.lastName ? 'error-ring' : ''}`} />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">E-mail</label>
              <input type="email" value={formData.email} onChange={(e) => handleChange(e, 'email')}
                placeholder="name@email.com"
                className={`input-field w-full rounded-2xl px-5 py-3.5 outline-none ${errors.email ? 'error-ring animate-shake' : ''}`} />
              {errors.email && <p className="text-[10px] text-red-500 font-bold mt-1.5 ml-1 uppercase">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
              <input type="password" value={formData.password} onChange={(e) => handleChange(e, 'password')}
                className="input-field w-full rounded-2xl px-5 py-3.5 outline-none" />
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 px-1">
                <Requirement label="8+ Characters" met={requirements.length} />
                <Requirement label="Uppercase" met={requirements.upper} />
                <Requirement label="One Number" met={requirements.number} />
                <Requirement label="Special Char" met={requirements.special} />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Confirm Password</label>
              <input type="password" value={formData.confirmPassword} onChange={(e) => handleChange(e, 'confirmPassword')}
                className={`input-field w-full rounded-2xl px-5 py-3.5 outline-none ${errors.confirmPassword ? 'error-ring animate-shake' : ''}`} />
              {errors.confirmPassword && <p className="text-[10px] text-red-500 font-bold mt-1.5 ml-1 uppercase">{errors.confirmPassword}</p>}
            </div>

            <button onClick={handleSignUp} className="btn-gradient w-full text-white py-4 rounded-2xl font-bold text-lg shadow-xl mt-6 active:scale-95 transition-all">
              Create Account
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function Requirement({ label, met }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all duration-300 ${met ? 'bg-green-500 scale-110' : 'bg-gray-200'}`}>
        {met && <i className="fa-solid fa-check text-[7px] text-white"></i>}
      </div>
      <span className={`text-[10px] font-bold tracking-tight transition-colors ${met ? 'text-green-600' : 'text-gray-400'}`}>{label}</span>
    </div>
  );
}