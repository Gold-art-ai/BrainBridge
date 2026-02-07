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
        body { margin: 0; padding: 0; background: #ffffff; overflow-x: hidden; }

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
        }

        /* Large Teal Decorative Arcs (Reference Matching) */
        .arc-overlay {
          position: absolute;
          width: 1000px; height: 1000px;
          border-radius: 50%;
          border: 90px solid rgba(204, 232, 231, 0.4);
          right: -10%; top: -10%;
          z-index: 1;
        }

        .arc-inner {
          position: absolute;
          width: 600px; height: 600px;
          border-radius: 50%;
          border: 50px solid rgba(204, 232, 231, 0.3);
          left: -5%; bottom: -5%;
          z-index: 1;
        }

        /* Main Glass Card */
        .main-card {
          position: relative;
          z-index: 10;
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.8);
          border-radius: 2.5rem;
          width: 100%;
          max-width: 1000px; /* Wider for the split layout */
          display: flex;
          overflow: hidden;
          box-shadow: 0 40px 120px -20px rgba(0, 0, 0, 0.1);
        }

        /* Input Fields: Gray to Black text */
        .input-field {
          background-color: #f8fafc;
          color: #94a3b8; 
          transition: all 0.2s ease;
          border: 1px solid #e2e8f0;
        }
        .input-field:focus {
          color: #000000 !important;
          background-color: #ffffff !important;
          border-color: #3A38DE !important;
          box-shadow: 0 0 0 4px rgba(58, 56, 222, 0.05);
        }

        .btn-gradient {
          background: linear-gradient(90deg, #08075C, #3A38DE);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-gradient:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(58, 56, 222, 0.2);
        }

        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        .error-ring { border-color: #ef4444 !important; }
      `}} />

      <div className="page-wrapper">
        {/* Background Elements */}
        <div className="arc-overlay"></div>
        <div className="arc-inner"></div>

        <div className="main-card flex-col lg:flex-row">
          
          {/* LEFT SIDE: FORM */}
          <div className="w-full lg:w-1/2 p-8 sm:p-12 md:p-16 bg-white/50">
            <h1 className="text-3xl font-bold mb-6 bg-clip-text text-transparent w-fit"
              style={{ fontFamily: "'Playpen Sans', cursive", backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
              BrainBridge
            </h1>

            <h2 className="text-3xl font-bold mb-1 text-[#08075C]">Create an account</h2>
            <p className="text-sm text-gray-500 mb-8 font-medium">
              Join the developer hub. Already a member? <Link href="/login" className="text-indigo-600 underline">Login</Link>
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Username</label>
                <input type="text" value={formData.username} onChange={(e) => handleChange(e, 'username')}
                  className={`input-field w-full rounded-2xl px-5 py-3.5 outline-none ${errors.username ? 'error-ring animate-shake' : ''}`} />
              </div>

              <div className="flex gap-4">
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

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">E-mail</label>
                <input type="email" value={formData.email} onChange={(e) => handleChange(e, 'email')}
                  placeholder="name@email.com"
                  className={`input-field w-full rounded-2xl px-5 py-3.5 outline-none ${errors.email ? 'error-ring animate-shake' : ''}`} />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
                <input type="password" value={formData.password} onChange={(e) => handleChange(e, 'password')}
                  className="input-field w-full rounded-2xl px-5 py-3.5 outline-none" />
                <div className="grid grid-cols-2 gap-2 mt-3 px-1">
                  <Requirement label="8+ Chars" met={requirements.length} />
                  <Requirement label="Uppercase" met={requirements.upper} />
                  <Requirement label="One Number" met={requirements.number} />
                  <Requirement label="Special" met={requirements.special} />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Confirm Password</label>
                <input type="password" value={formData.confirmPassword} onChange={(e) => handleChange(e, 'confirmPassword')}
                  className={`input-field w-full rounded-2xl px-5 py-3.5 outline-none ${errors.confirmPassword ? 'error-ring animate-shake' : ''}`} />
                {errors.confirmPassword && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.confirmPassword}</span>}
              </div>

              <button onClick={handleSignUp} className="btn-gradient w-full text-white py-4 rounded-2xl font-bold text-lg shadow-xl mt-4 active:scale-95 transition-all">
                Create Account
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: ILLUSTRATION (Teal Matching) */}
          <div className="hidden lg:flex w-1/2 bg-[#f4fcfb] relative items-center justify-center p-16">
            <div className="relative z-20 text-center">
               <div className="w-32 h-32 bg-white rounded-[2rem] flex items-center justify-center shadow-xl mb-10 mx-auto border border-teal-50">
                  <i className="fa-solid fa-layer-group text-5xl text-teal-300"></i>
               </div>
               <h3 className="text-3xl font-bold text-teal-900 mb-4 leading-tight">
                 Build your legacy.
               </h3>
               <p className="text-teal-600 font-medium max-w-xs mx-auto mb-8 leading-relaxed">
                 The world's first open-source hub specifically designed for verified project showcase.
               </p>
               <div className="flex justify-center gap-2">
                  <span className="w-12 h-2 bg-teal-400 rounded-full"></span>
                  <span className="w-2 h-2 bg-teal-100 rounded-full"></span>
                  <span className="w-2 h-2 bg-teal-100 rounded-full"></span>
               </div>
            </div>
            {/* Inner accent circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-[40px] border-white/50 rounded-full"></div>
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
      <span className={`text-[10px] font-bold ${met ? 'text-green-600' : 'text-gray-400'}`}>{label}</span>
    </div>
  );
}