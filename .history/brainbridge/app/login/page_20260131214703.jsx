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
        {/* Playpen Sans for logo */}
        <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@600;700&display=swap" rel="stylesheet" />
        {/* Inter for the rest of the UI */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      {/* Global CSS for your custom classes like login-left-bg and btn-gradient */}
      <style dangerouslySetInnerHTML={{ __html: `
        .login-left-bg { background-color: #ffffff; }
        .login-right-bg { background-color: #0B0A5D; }
        .card-white { background-color: #ffffff; shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); }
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

          <label className="text-sm mb-1 text-gray-600">Username or email</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            className="w-full border border-gray-200 bg-transparent rounded-xl px-4 py-3 mb-4 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />

          <label className="text-sm mb-1 text-gray-600">Password</label>
          <div className="relative mb-4">
            <input
              type="password"
              placeholder="@#*%"
              className="w-full border border-gray-200 bg-transparent rounded-xl px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <button className="absolute right-3 top-3 text-gray-400">👁️</button>
          </div>

          <div className="flex justify-between items-center mb-6">
            <label className="flex items-center text-sm text-gray-600">
              <input type="checkbox" className="mr-2" />
              Remember me
            </label>
            <span className="text-sm text-blue-700 cursor-pointer">Forgot Password?</span>
          </div>

          <button className="btn-gradient text-white py-3 rounded-full font-semibold mb-6 w-full">Login</button>

          <div className="flex items-center mb-6">
            <div className="flex-grow h-px bg-gray-300" />
            <span className="mx-3 text-sm text-gray-400">OR</span>
            <div className="flex-grow h-px bg-gray-300" />
          </div>

          <button className="w-full border border-gray-200 py-3 rounded-full mb-3 flex items-center justify-center gap-3 bg-white hover:bg-gray-50 transition-colors">
            <span className="font-bold text-red-500">G</span>
            <span className="text-sm text-gray-700">Continue with Google</span>
          </button>

          <button className="w-full border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 transition-colors">
            <span className="font-bold text-black">f</span>
            <span className="text-sm text-gray-700">Continue with Github</span>
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2 relative login-right-bg overflow-hidden flex flex-col items-center justify-center py-20">
          <div className="relative z-20 card-white p-8 w-[460px] rounded-2xl flex items-center gap-6 shadow-2xl">
            <div className="flex-1">
              <h3 className="text-2xl font-semibold mb-8 bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)",
                }}
              >
                Build. Showcase.
                <br /> Connect.
              </h3>

              <p className="text-sm text-[#3A38DE] mb-6">
                A developer hub for showcasing projects and connecting with collaborators and enterprises.
              </p>

              <button className="btn-gradient text-white px-6 py-2 rounded-full text-sm">Learn more</button>
            </div>

            <div className="w-36 h-36 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs text-center px-2 font-bold uppercase tracking-widest">
              Illustration
            </div>
          </div>

          <p className="mt-16 text-white text-2xl z-20">A growing hub for developers</p>
        </div>
      </div>
    </>
  );
}