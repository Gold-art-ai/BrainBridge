"use client";

import React from 'react';
import Script from 'next/script';

export default function LoginPage() {
  return (
    <>
      {/* Load Tailwind via Next.js Script component for better performance */}
      <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />

      {/* Injecting fonts and global styles correctly */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body { 
          font-family: 'Plus Jakarta Sans', sans-serif; 
          margin: 0;
        }
      `}} />

      <div className="min-h-screen flex bg-white">
        {/* LEFT SIDE: FORM */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-10 md:px-24 lg:px-32">
          <h1 className="text-2xl font-black text-[#08075C] mb-12 tracking-tight">
            BrainBridge
          </h1>

          <div className="mb-10">
            <h2 className="text-4xl font-bold text-[#0F0E62] mb-3">Sign in</h2>
            <p className="text-gray-400 text-sm font-medium">
              Don't have an account? <a href="#" className="text-[#3A38DE] underline underline-offset-4 font-bold">Create now</a>
            </p>
          </div>

          <form className="flex flex-col" onSubmit={(e) => e.preventDefault()}>
            <label className="text-xs font-semibold text-gray-400 mb-2 ml-1">Username or email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="border border-gray-100 bg-gray-50/50 rounded-xl px-4 py-3.5 mb-5 focus:ring-2 focus:ring-[#3A38DE]/20 focus:bg-white outline-none transition-all"
            />

            <label className="text-xs font-semibold text-gray-400 mb-2 ml-1">Password</label>
            <div className="relative mb-2">
              <input
                type="password"
                placeholder="@#*%"
                className="w-full border border-gray-100 bg-gray-50/50 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-[#3A38DE]/20 focus:bg-white outline-none transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer">
                👁️
              </span>
            </div>

            <div className="flex justify-between items-center mb-8">
              <label className="flex items-center text-xs text-gray-400 cursor-pointer select-none">
                <input type="checkbox" className="mr-2 w-4 h-4 rounded border-gray-300 accent-[#3A38DE]" />
                Remember me
              </label>
              <span className="text-xs text-[#3A38DE] font-bold underline underline-offset-4 cursor-pointer">
                Forgot Password?
              </span>
            </div>

            <button
              className="text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#08075C]/20 transition-all active:scale-[0.98]"
              style={{ background: "linear-gradient(90deg, #08075C, #3A38DE)" }}
            >
              Login
            </button>
          </form>

          {/* OR Divider */}
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-[10px] font-bold tracking-widest text-gray-300 uppercase">
              <span className="bg-white px-4">OR</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button className="flex items-center justify-center gap-3 border border-gray-100 py-3.5 rounded-full text-gray-500 font-bold text-sm hover:bg-gray-50 transition-colors">
               Continue with Google
            </button>
            <button className="flex items-center justify-center gap-3 border border-gray-100 py-3.5 rounded-full text-gray-500 font-bold text-sm hover:bg-gray-50 transition-colors">
               Continue with GitHub
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: HUB */}
        <div className="hidden lg:flex w-1/2 relative bg-[#0B0A5D] overflow-hidden flex-col items-center justify-center">
          <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#3A38DE] opacity-20 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex flex-col items-center">
            {/* The Floating Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-10 w-[420px] mb-16">
              <h3 className="text-3xl font-extrabold mb-4 tracking-tight leading-tight">
                <span className="text-[#08075C]">Build. </span>
                <span className="text-[#3A38DE]">Showcase. </span>
                <br />
                <span className="text-[#08075C]">Connect.</span>
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                A developer hub for showcasing projects and connecting with collaborators and enterprises.
              </p>
              <button
                className="text-white px-10 py-3 rounded-xl font-bold text-sm"
                style={{ background: "linear-gradient(90deg, #08075C, #3A38DE)" }}
              >
                Learn more
              </button>
            </div>

            <h3 className="text-white text-3xl font-bold tracking-tight mb-16">
              A growing hub for <span className="text-white/70 font-medium italic">developers</span>
            </h3>

            {/* Pagination Controls */}
            <div className="flex items-center gap-8 text-white/30">
              <button className="hover:text-white transition-colors">{"<"}</button>
              <div className="flex gap-3">
                <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-white/20 rounded-full"></div>
              </div>
              <button className="hover:text-white transition-colors">{">"}</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}