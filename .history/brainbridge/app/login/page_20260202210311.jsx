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
        body { margin: 0; padding: 0; background: #ffffff; overflow-x: hidden; }

        /* Blueprint Grid - Stronger line color for more impact */
        .page-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: 
            linear-gradient(rgba(58, 56, 222, 0.12) 1.5px, transparent 1.5px),
            linear-gradient(90deg, rgba(58, 56, 222, 0.12) 1.5px, transparent 1.5px);
          background-size: 50px 50px;
          position: relative;
          padding: 40px 20px;
        }

        /* Bold Accent Arcs - Increased Opacity */
        .arc-overlay {
          position: absolute;
          width: 1100px; height: 1100px;
          border-radius: 50%;
          border: 110px solid rgba(58, 56, 222, 0.06);
          right: -10%; top: -10%;
          z-index: 1;
        }

        .arc-inner {
          position: absolute;
          width: 750px; height: 750px;
          border-radius: 50%;
          border: 70px solid rgba(8, 7, 92, 0.05);
          left: -8%; bottom: -8%;
          z-index: 1;
        }

        /* Main Glass Card - Stronger border and shadow */
        .main-card {
          position: relative;
          z-index: 10;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(12px);
          border: 2px solid rgba(58, 56, 222, 0.15);
          border-radius: 2.75rem;
          width: 100%;
          max-width: 1000px;
          display: flex;
          overflow: hidden;
          box-shadow: 0 60px 120px -20px rgba(8, 7, 92, 0.25);
        }

        .input-field {
          background-color: #f8fafc;
          color: #1e293b; 
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1.5px solid #e2e8f0;
        }
        .input-field:focus {
          color: #000000 !important;
          background-color: #ffffff !important;
          border-color: #3A38DE !important;
          box-shadow: 0 0 0 4px rgba(58, 56, 222, 0.1);
        }

        /* High Intensity Brand Button */
        .btn-brand {
          background: linear-gradient(135deg, #08075C 0%, #3A38DE 100%);
          transition: all 0.3s ease;
          box-shadow: 0 8px 20px rgba(58, 56, 222, 0.3);
        }
        .btn-brand:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 30px rgba(58, 56, 222, 0.45);
          filter: brightness(1.15);
        }

        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        .error-ring { border-color: #ef4444 !important; background-color: #fef2f2; }
      `}} />

      <div className="page-wrapper">
        <div className="arc-overlay"></div>
        <div className="arc-inner"></div>

        <div className="main-card flex-col lg:flex-row">
          
          {/* LEFT SIDE: LOGIN FORM */}
          <div className="w-full lg:w-1/2 p-8 sm:p-12 md:p-16 bg-white">
            <h1 className="text-3xl font-bold mb-10 bg-clip-text text-transparent w-fit"
              style={{ fontFamily: "'Playpen Sans', cursive", backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE)" }}>
              BrainBridge
            </h1>

            <h2 className="text-4xl font-extrabold mb-1 text-[#08075C] tracking-tight">Welcome Back</h2>
            <p className="text-sm text-slate-500 mb-10 font-medium">
              Ready to code? <Link href="/signup" className="text-[#3A38DE] font-bold hover:underline decoration-2">Sign Up</Link>
            </p>

            <div className="space-y-6">
              <div>
                <label className="text-[11px] font-black text-[#08075C]/50 uppercase tracking-[0.15em] ml-1">E-mail Address</label>
                <input type="email" value={formData.email} onChange={(e) => handleChange(e, 'email')}
                  className={`input-field w-full rounded-2xl px-5 py-4 outline-none mt-1.5 ${errors.email ? 'error-ring animate-shake' : ''}`} 
                  placeholder="name@email.com" />
              </div>

              <div>
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[11px] font-black text-[#08075C]/50 uppercase tracking-[0.15em]">Password</label>
                  <Link href="/forgot" className="text-[11px] font-bold text-[#3A38DE] hover:text-[#08075C] transition-colors">FORGOT?</Link>
                </div>
                <input type="password" value={formData.password} onChange={(e) => handleChange(e, 'password')}
                  className={`input-field w-full rounded-2xl px-5 py-4 outline-none mt-1.5 ${errors.password ? 'error-ring animate-shake' : ''}`} />
              </div>

              <div className="flex items-center gap-2.5 ml-1 pt-2">
                <input type="checkbox" id="remember" className="w-5 h-5 accent-[#3A38DE] border-slate-300 rounded cursor-pointer" />
                <label htmlFor="remember" className="text-[13px] text-slate-600 font-bold cursor-pointer select-none">Stay signed in</label>
              </div>

              <button onClick={handleLogin} className="btn-brand w-full text-white py-4.5 rounded-2xl font-black text-lg uppercase tracking-wider mt-4 active:scale-[0.98]">
                Authorize Account
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: BRAND SHOWCASE - Stronger Blue Depth */}
          <div className="hidden lg:flex w-1/2 bg-[#EEF2FF] relative items-center justify-center p-16">
            <div className="relative z-20 text-center">
               <div className="w-36 h-36 bg-white rounded-[2.5rem] flex items-center justify-center shadow-2xl mb-12 mx-auto border-2 border-indigo-50">
                  <i className="fa-solid fa-bolt-lightning text-6xl text-[#3A38DE] drop-shadow-[0_4px_12px_rgba(58,56,222,0.3)]"></i>
               </div>
               <h3 className="text-4xl font-black text-[#08075C] mb-5 leading-[1.1] tracking-tighter">
                 Accelerate Your<br/>Workflow.
               </h3>
               <p className="text-[#3A38DE] font-bold max-w-xs mx-auto mb-10 leading-relaxed text-sm">
                 Sync with the most powerful developer ecosystem on the planet.
               </p>
               <div className="flex justify-center gap-3">
                  <span className="w-3 h-3 bg-white border-2 border-[#3A38DE]/20 rounded-full"></span>
                  <span className="w-14 h-3 bg-[#08075C] rounded-full shadow-lg"></span>
                  <span className="w-3 h-3 bg-white border-2 border-[#3A38DE]/20 rounded-full"></span>
               </div>
            </div>
            
            {/* Dynamic Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#3A38DE]/10 via-transparent to-white/60"></div>
          </div>

        </div>
      </div>
    </>
  );
}