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
        .login-right-bg { background-color: #0B0A5D; }
        .btn-gradient { background: linear-gradient(90deg, #08075C, #3A38DE); }
        .card-white { background-color: #ffffff; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
        /* Ensures icons are visible and sized correctly */
        .fa-brands, .fa-solid { display: inline-block !important; }
      `}} />

      <div className="min-h-screen flex font-sans bg-white">
        {/* LEFT SIDE */}
        <div className="w-1/2 flex flex-col justify-center px-20 py-16">
          <h1
            className="text-3xl font-bold mb-8 bg-clip-text text-transparent"
            style={{
              fontFamily: "'Playpen Sans', cursive",
              backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)",
            }}
          >
            BrainBridge
          </h1>

          <h2 className="text-4xl font-semibold mb-3 text-[#0b0a5d]">Sign in</h2>
          <p className="text-sm text-gray-500 mb-6">
            Don&apos;t have an account? <span className="text-blue-700 cursor-pointer underline">Create now</span>
          </p>

          <div className="flex flex-col">
            <label className="text-sm mb-1 text-gray-600 font-medium">Username or email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full border border-gray-200 bg-transparent rounded-xl px-4 py-3 mb-4 focus:ring-2 focus:ring-indigo-300 outline-none"
            />

            <label className="text-sm mb-1 text-gray-600 font-medium">Password</label>
            <div className="relative mb-4">
              <input
                type="password"
                placeholder="@#*%"
                className="w-full border border-gray-200 bg-transparent rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-300 outline-none"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                <i className="fa-solid fa-eye"></i>
              </button>
            </div>

            <div className="flex justify-between items-center mb-6">
              <label className="flex items-center text-sm text-gray-600 cursor-pointer">
                <input type="checkbox" className="mr-2 w-4 h-4 accent-[#3A38DE]" />
                Remember me
              </label>
              <span className="text-sm text-blue-700 font-medium cursor-pointer">Forgot Password?</span>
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
            <button className="flex-1 border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50">
              <i className="fa-brands fa-google text-[#EA4335]"></i>
              <span className="text-sm font-semibold text-gray-700">Google</span>
            </button>

            <button className="flex-1 border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50">
              <i className="fa-brands fa-github text-black"></i>
              <span className="text-sm font-semibold text-gray-700">Github</span>
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2 relative login-right-bg overflow-hidden flex flex-col items-center justify-center py-20">
          <div className="relative z-20 card-white p-8 w-[460px] rounded-2xl flex items-center gap-6">
            <div className="flex-1">
              <h3 className="text-2xl font-semibold mb-8 bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)" }}>
                Build. Showcase. <br /> Connect.
              </h3>
              <p className="text-sm text-[#3A38DE] font-medium mb-6">
                A developer hub for showcasing projects and connecting with collaborators and enterprises.
              </p>
              <button className="btn-gradient text-white px-6 py-2 rounded-full text-sm font-bold">Learn more</button>
            </div>
            <div className="w-32 h-32 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100">
               <i className="fa-solid fa-code text-4xl text-gray-200"></i>
            </div>
          </div>
          <p className="mt-16 text-white text-2xl z-20 font-bold">
            A growing hub for <span className="opacity-70 font-medium italic">developers</span>
          </p>
        </div>
      </div>
    </>
  );
}