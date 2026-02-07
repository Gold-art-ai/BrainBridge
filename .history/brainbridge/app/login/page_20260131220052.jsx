"use client";

import React from 'react';

export default function LoginPage() {
  return (
    <>
      {/* 1. Standardizing the Font Awesome Import */}
      <link 
        rel="stylesheet" 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" 
        integrity="sha512-z3gLpd7yknf1YoNbCzqRKc4qyor8gaKU1qmn+CShxbuBusANI9QpRohGBreCFkKxLhei6S9CQXFEbbKuqLg0DA==" 
        crossOrigin="anonymous" 
        referrerPolicy="no-referrer" 
      />
      
      {/* 2. Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        
        @keyframes pulse-glow {
          0% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
          100% { opacity: 0.5; transform: scale(1); }
        }

        .login-right-bg { 
          background-color: #0B0A5D;
          background-image: 
            radial-gradient(at 0% 0%, hsla(241, 74%, 54%, 1) 0, transparent 50%), 
            radial-gradient(at 100% 100%, hsla(241, 74%, 20%, 1) 0, transparent 50%);
          position: relative;
        }

        .bg-glow {
          position: absolute;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(58, 56, 222, 0.4) 0%, transparent 70%);
          border-radius: 50%;
          filter: blur(60px);
          animation: pulse-glow 8s infinite ease-in-out;
        }

        .btn-gradient { background: linear-gradient(90deg, #08075C, #3A38DE); }
        
        .card-white { 
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4); 
          animation: float 6s infinite ease-in-out;
        }

        .fa-brands, .fa-solid { display: inline-block !important; }
      `}} />

      <div className="min-h-screen flex flex-col lg:flex-row font-sans bg-white">
        
        {/* LEFT SIDE (Responsive padding & width) */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-20 py-12 lg:py-16">
          <h1
            className="text-3xl font-bold mb-8 bg-clip-text text-transparent w-fit"
            style={{
              fontFamily: "'Playpen Sans', cursive",
              backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)",
            }}
          >
            BrainBridge
          </h1>

          <h2 className="text-3xl sm:text-4xl font-semibold mb-3 text-[#0b0a5d]">Sign in</h2>
          <p className="text-sm text-gray-500 mb-6">
            Don&apos;t have an account? <span className="text-blue-700 cursor-pointer underline font-medium">Create now</span>
          </p>

          <div className="flex flex-col max-w-md">
            <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Username or email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 mb-4 focus:ring-2 focus:ring-indigo-300 outline-none transition-all"
            />

            <label className="text-sm mb-1 text-gray-600 font-medium ml-1">Password</label>
            <div className="relative mb-4">
              <input
                type="password"
                placeholder="@#*%"
                className="w-full border border-gray-200 bg-gray-50/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-300 outline-none transition-all"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600">
                <i className="fa-solid fa-eye"></i>
              </button>
            </div>

            <div className="flex justify-between items-center mb-6">
              <label className="flex items-center text-sm text-gray-600 cursor-pointer select-none">
                <input type="checkbox" className="mr-2 w-4 h-4 accent-[#3A38DE]" />
                Remember me
              </label>
              <span className="text-sm text-blue-700 font-bold cursor-pointer hover:underline">Forgot Password?</span>
            </div>

            <button className="btn-gradient text-white py-3.5 rounded-full font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95">
              Login
            </button>
          </div>

          <div className="flex items-center my-6 max-w-md">
            <div className="flex-grow h-px bg-gray-200" />
            <span className="mx-3 text-[10px] font-black tracking-widest text-gray-300 uppercase">OR</span>
            <div className="flex-grow h-px bg-gray-200" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md">
            <button className="flex-1 border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 transition-colors shadow-sm">
              <i className="fa-brands fa-google text-[#EA4335]"></i>
              <span className="text-sm font-bold text-gray-700">Google</span>
            </button>

            <button className="flex-1 border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 transition-colors shadow-sm">
              <i className="fa-brands fa-github text-black"></i>
              <span className="text-sm font-bold text-gray-700">Github</span>
            </button>
          </div>
        </div>

        {/* RIGHT SIDE (High-End Mesh Background) */}
        <div className="hidden lg:flex w-1/2 relative login-right-bg overflow-hidden flex-col items-center justify-center py-20 px-10">
          {/* Animated Background Elements */}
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
            {/* Visual Pagination Indicator */}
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