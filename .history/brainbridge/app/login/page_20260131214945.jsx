"use client";

import React from 'react';
import Head from 'next/head';

export default function LoginPage() {
  return (
    <>
      <Head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .login-left-bg { background-color: #ffffff; }
        .login-right-bg { background-color: #0B0A5D; }
        .card-white { background-color: #ffffff; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
        .btn-gradient { 
          background: linear-gradient(90deg, #08075C, #3A38DE); 
        }
      `}} />

      <div className="min-h-screen flex font-sans">
        {/* LEFT SIDE */}
        <div className="w-1/2 login-left-bg flex flex-col justify-center px-20 py-16">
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

          <label className="text-sm mb-1 text-gray-600 font-medium">Username or email</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            className="w-full border border-gray-200 bg-transparent rounded-xl px-4 py-3 mb-4 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />

          <label className="text-sm mb-1 text-gray-600 font-medium">Password</label>
          <div className="relative mb-4">
            <input
              type="password"
              placeholder="@#*%"
              className="w-full border border-gray-200 bg-transparent rounded-xl px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            {/* Font Awesome Eye Icon */}
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#3A38DE]">
              <i className="fa-solid fa-eye text-sm"></i>
            </button>
          </div>

          <div className="flex justify-between items-center mb-6">
            <label className="flex items-center text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" className="mr-2 w-4 h-4 rounded accent-[#3A38DE]" />
              Remember me
            </label>
            <span className="text-sm text-blue-700 font-medium cursor-pointer">Forgot Password?</span>
          </div>

          <button className="btn-gradient text-white py-3 rounded-full font-semibold mb-6 w-full shadow-lg shadow-blue-900/20 active:scale-95 transition-transform">
            Login
          </button>

          <div className="flex items-center mb-6">
            <div className="flex-grow h-px bg-gray-200" />
            <span className="mx-3 text-[10px] font-bold tracking-widest text-gray-300">OR</span>
            <div className="flex-grow h-px bg-gray-200" />
          </div>

          <div className="flex gap-4">
            {/* Updated Google Button with Icon */}
            <button className="flex-1 border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 transition-colors">
              <i className="fa-brands fa-google text-red-500"></i>
              <span className="text-sm font-semibold text-gray-700">Google</span>
            </button>

            {/* Updated GitHub Button with Icon */}
            <button className="flex-1 border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 transition-colors">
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
                style={{
                  backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)",
                }}
              >
                Build. Showcase.
                <br /> Connect.
              </h3>

              <p className="text-sm text-[#3A38DE] font-medium mb-6">
                A developer hub for showcasing projects and connecting with collaborators and enterprises.
              </p>

              <button className="btn-gradient text-white px-6 py-2 rounded-full text-sm font-bold shadow-md">
                Learn more
              </button>
            </div>

            <div className="w-36 h-36 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100">
               <i className="fa-solid fa-layer-group text-3xl text-gray-200"></i>
            </div>
          </div>

          <p className="mt-16 text-white text-2xl z-20 font-bold tracking-tight">
            A growing hub for <span className="opacity-70 font-medium italic">developers</span>
          </p>
        </div>
      </div>
    </>
  );
}