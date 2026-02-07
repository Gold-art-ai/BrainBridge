"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleLogin = () => {
    let newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) alert("Welcome back!");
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
        body { margin: 0; padding: 0; background: #020617; overflow-x: hidden; }

        /* Neon Blueprint Grid */
        .page-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #020617;
          background-image: 
            linear-gradient(rgba(0, 242, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 242, 255, 0.1) 1px, transparent 1px);
          background-size: 45px 45px;
          position: relative;
          padding: 40px 20px;
        }

        /* Stronger Neon Arcs */
        .arc-overlay {
          position: absolute;
          width: 1100px; height: 1100px;
          border-radius: 50%;
          border: 80px solid rgba(58, 56, 222, 0.15);
          right: -10%; top: -10%;
          filter: blur(40px);
          z-index: 1;
        }

        .arc-inner {
          position: absolute;
          width: 700px; height: 700px;
          border-radius: 50%;
          border: 40px solid rgba(0, 242, 255, 0.1);
          left: -5%; bottom: -5%;
          filter: blur(30px);
          z-index: 1;
        }

        /* Main Glass Card with Neon Border */
        .main-card {
          position: relative;
          z-index: 10;
          background: rgba(255, 255, 255, 0.98);
          border: 2px solid rgba(0, 242, 255, 0.5);
          border-radius: 2.5rem;
          width: 100%;
          max-width: 1000px;
          display: flex;
          overflow: hidden;
          box-shadow: 0 0 40px rgba(0, 242, 255, 0.2), 0 50px 100px -20px rgba(0, 0, 0, 0.3);
        }

        .input-field {
          background-color: #f8fafc;
          color: #1e293b;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }
        .input-field:focus {
          border-color: #00f2ff !important;
          box-shadow: 0 0 15px rgba(0, 242, 255, 0.3);
          background-color: #ffffff !important;
        }

        /* Strong Neon Button */
        .btn-neon {
          background: linear-gradient(90deg, #3A38DE, #00f2ff);
          color: white;
          text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
          box-shadow: 0 0 20px rgba(58, 56, 222, 0.4);
          transition: all 0.3s ease;
        }
        .btn-neon:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 35px rgba(0, 242, 255, 0.6);
          filter: brightness(1.2);
        }

        @keyframes pulse { 0% { opacity: 0.6; } 100% { opacity: 1; } }
        .neon-text { animation: pulse 2s infinite alternate; }
      `}} />

      <div className="page-wrapper">
        <div className="arc-overlay"></div>
        <div className="arc-inner"></div>

        <div className="main-card flex-col lg:flex-row">
          
          {/* LEFT SIDE: LOGIN FORM */}
          <div className="w-full lg:w-1/2 p-8 sm:p-12 md:p-16">
            <h1 className="text-4xl font-bold mb-10 bg-clip-text text-transparent w-fit neon-text"
              style={{ fontFamily: "'Playpen Sans', cursive", backgroundImage: "linear-gradient(90deg, #3A38DE, #00f2ff)" }}>
              BrainBridge
            </h1>

            <h2 className="text-3xl font-black mb-1 text-slate-900 tracking-tight">WELCOME BACK</h2>
            <p className="text-sm text-slate-400 mb-8 font-medium">
              New here? <Link href="/signup" className="text-[#3A38DE] font-bold hover:text-[#00f2ff] transition-colors">Create account</Link>
            </p>

            <div className="space-y-6">
              <div>
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-tighter ml-1">Secure Email</label>
                <input type="email" value={formData.email} onChange={(e) => handleChange(e, 'email')}
                  className={`input-field w-full rounded-2xl px-5 py-4 outline-none mt-1 font-medium ${errors.email ? 'border-red-500' : ''}`} 
                  placeholder="dev@brainbridge.io" />
              </div>

              <div>
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[11px] font-black text-slate-500 uppercase tracking-tighter">Access Key</label>
                  <Link href="/forgot" className="text-[10px] font-bold text-[#3A38DE] hover:text-[#00f2ff]">LOST KEY?</Link>
                </div>
                <input type="password" value={formData.password} onChange={(e) => handleChange(e, 'password')}
                  className={`input-field w-full rounded-2xl px-5 py-4 outline-none mt-1 ${errors.password ? 'border-red-500' : ''}`} />
              </div>

              <button onClick={handleLogin} className="btn-neon w-full py-4 rounded-2xl font-black text-lg uppercase tracking-widest mt-4 active:scale-95">
                Authorize
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: NEON PANEL */}
          <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center p-16">
            <div className="relative z-20 text-center">
               <div className="w-32 h-32 bg-slate-800 rounded-[2.5rem] flex items-center justify-center shadow-[0_0_50px_rgba(58,56,222,0.3)] mb-10 mx-auto border border-slate-700">
                  <i className="fa-solid fa-terminal text-5xl text-[#00f2ff] drop-shadow-[0_0_10px_#00f2ff]"></i>
               </div>
               <h3 className="text-3xl font-black text-white mb-4 leading-tight uppercase tracking-tighter">
                 Connect to the<br/><span className="text-[#00f2ff]">Mainframe.</span>
               </h3>
               <p className="text-slate-400 font-medium max-w-xs mx-auto mb-8 leading-relaxed">
                 Enter your credentials to sync with the global developer network.
               </p>
               <div className="flex justify-center gap-2">
                  <span className="w-12 h-2 bg-[#00f2ff] rounded-full shadow-[0_0_10px_#00f2ff]"></span>
                  <span className="w-2 h-2 bg-slate-700 rounded-full"></span>
                  <span className="w-2 h-2 bg-slate-700 rounded-full"></span>
               </div>
            </div>
            
            {/* Dark gradient overlay for that tech feel */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent opacity-60"></div>
          </div>

        </div>
      </div>
    </>
  );
}