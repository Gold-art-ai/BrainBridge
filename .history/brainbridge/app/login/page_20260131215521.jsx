"use client";

import React from 'react';

export default function LoginPage() {
  return (
    <>
      {/* Font Awesome & Google Fonts */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style dangerouslySetInnerHTML={{ __html: `
        .login-right-bg { 
          background: #0B0A5D;
          position: relative;
          overflow: hidden;
        }

        /* Animated background glows */
        .glow-1 {
          position: absolute;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(58, 56, 222, 0.4) 0%, transparent 70%);
          top: -100px;
          right: -100px;
          border-radius: 50%;
          filter: blur(60px);
        }

        .glow-2 {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(15, 14, 98, 0.6) 0%, transparent 70%);
          bottom: -150px;
          left: -150px;
          border-radius: 50%;
          filter: blur(80px);
        }

        /* Mesh Gradient overlay */
        .mesh-gradient {
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(at 0% 0%, hsla(241, 74%, 54%, 0.15) 0, transparent 50%), 
            radial-gradient(at 100% 100%, hsla(241, 74%, 54%, 0.1) 0, transparent 50%);
        }

        .btn-gradient { background: linear-gradient(90deg, #08075C, #3A38DE); }
        
        .card-white { 
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); 
        }

        .illustration-box {
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          position: relative;
        }

        .illustration-box::after {
          content: '';
          position: absolute;
          width: 80%;
          height: 80%;
          border: 2px dashed #cbd5e1;
          border-radius: 12px;
        }
      `}} />

      <div className="min-h-screen flex font-sans bg-white">
        {/* LEFT SIDE (Form remains exactly as you liked it) */}
        <div className="w-1/2 flex flex-col justify-center px-20 py-16">
          <h1 className="text-3xl font-bold mb-8 bg-clip-text text-transparent"
            style={{ fontFamily: "'Playpen Sans', cursive", backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
            BrainBridge
          </h1>

          <h2 className="text-4xl font-semibold mb-3 text-[#0b0a5d]">Sign in</h2>
          <p className="text-sm text-gray-500 mb-6">
            Don&apos;t have an account? <span className="text-blue-700 cursor-pointer underline">Create now</span>
          </p>

          <div className="flex flex-col">
            <label className="text-sm mb-1 text-gray-600 font-medium">Username or email</label>
            <input type="email" placeholder="example@gmail.com" className="w-full border border-gray-200 bg-transparent rounded-xl px-4 py-3 mb-4 focus:ring-2 focus:ring-indigo-300 outline-none" />

            <label className="text-sm mb-1 text-gray-600 font-medium">Password</label>
            <div className="relative mb-4">
              <input type="password" placeholder="@#*%" className="w-full border border-gray-200 bg-transparent rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-300 outline-none" />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                <i className="fa-solid fa-eye"></i>
              </button>
            </div>

            <div className="flex justify-between items-center mb-6 text-sm">
              <label className="flex items-center text-gray-600 cursor-pointer">
                <input type="checkbox" className="mr-2 w-4 h-4 accent-[#3A38DE]" />
                Remember me
              </label>
              <span className="text-blue-700 font-medium cursor-pointer">Forgot Password?</span>
            </div>

            <button className="btn-gradient text-white py-3 rounded-full font-semibold mb-6 w-full shadow-lg transition-transform active:scale-95">
              Login
            </button>
          </div>

          <div className="flex items-center mb-6">
            <div className="flex-grow h-px bg-gray-200" />
            <span className="mx-3 text-[10px] font-bold tracking-widest text-gray-300 uppercase">OR</span>
            <div className="flex-grow h-px bg-gray-200" />
          </div>

          <div className="flex gap-4">
            <button className="flex-1 border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 transition-all">
              <i className="fa-brands fa-google text-[#EA4335]"></i>
              <span className="text-sm font-semibold text-gray-700">Google</span>
            </button>
            <button className="flex-1 border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 transition-all">
              <i className="fa-brands fa-github text-black"></i>
              <span className="text-sm font-semibold text-gray-700">Github</span>
            </button>
          </div>
        </div>

        {/* RIGHT SIDE (MODERNIZED) */}
        <div className="w-1/2 login-right-bg flex flex-col items-center justify-center py-20 relative">
          <div className="mesh-gradient"></div>
          <div className="glow-1"></div>
          <div className="glow-2"></div>

          {/* Floating Card */}
          <div className="relative z-20 card-white p-10 w-[480px] rounded-3xl flex items-center gap-8">
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-6 bg-clip-text text-transparent leading-tight"
                style={{ backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
                Build. Showcase. <br /> Connect.
              </h3>
              <p className="text-sm text-[#3A38DE] font-medium mb-8 leading-relaxed">
                A developer hub for showcasing projects and connecting with collaborators and enterprises.
              </p>
              <button className="btn-gradient text-white px-8 py-2.5 rounded-full text-xs font-bold shadow-xl hover:shadow-indigo-500/40 transition-all">
                Learn more
              </button>
            </div>

            {/* Illustration Slot */}
            <div className="w-36 h-36 illustration-box rounded-2xl flex items-center justify-center">
               <i className="fa-solid fa-code text-4xl text-[#3A38DE]/20 z-10"></i>
            </div>
          </div>

          <div className="mt-20 text-center z-20">
            <p className="text-white text-3xl font-bold tracking-tight">
              A growing hub for <span className="text-indigo-300 italic font-medium">developers</span>
            </p>
            {/* Minimal Dot Nav */}
            <div className="flex justify-center gap-3 mt-8 opacity-50">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <div className="w-2 h-2 bg-white/30 rounded-full"></div>
                <div className="w-2 h-2 bg-white/30 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}