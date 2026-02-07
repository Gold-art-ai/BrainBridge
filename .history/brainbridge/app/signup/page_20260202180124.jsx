"use client";

import React from 'react';

export default function SignUpPage() {
  return (
    <>
      {/* Font Awesome & Google Fonts */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes rotate-bg {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .signup-container {
          background-color: #05043e;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Moving background blobs for eye-catching effect */
        .blob {
          position: absolute;
          width: 600px;
          height: 600px;
          background: linear-gradient(135deg, #3A38DE 0%, #08075C 100%);
          filter: blur(80px);
          border-radius: 50%;
          z-index: 0;
          animation: rotate-bg 20s infinite linear;
          opacity: 0.6;
        }

        .blob-1 { top: -200px; left: -100px; }
        .blob-2 { bottom: -200px; right: -100px; background: linear-gradient(135deg, #0F0E62 0%, #3A38DE 100%); }

        .glass-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 40px 100px rgba(0, 0, 0, 0.5);
          z-index: 10;
        }

        .input-style {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .input-style:focus {
          border-color: #3A38DE;
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(58, 56, 222, 0.1);
        }

        .btn-main {
          background: linear-gradient(90deg, #08075C, #3A38DE);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-main:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(58, 56, 222, 0.3);
        }
      `}} />

      <div className="min-h-screen signup-container p-4 sm:p-8 font-sans">
        {/* Animated Backgrounds */}
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>

        <div className="glass-card w-full max-w-4xl rounded-[2.5rem] flex flex-col md:flex-row overflow-hidden">
          
          {/* LEFT CONTENT: BRANDING & MOTIVATION */}
          <div className="w-full md:w-[40%] bg-[#0B0A5D] p-10 lg:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h1 className="text-2xl font-bold mb-12" style={{ fontFamily: "'Playpen Sans', cursive" }}>
                BrainBridge
              </h1>
              <h2 className="text-3xl font-bold leading-tight mb-4">
                Start your <br />
                <span className="text-indigo-400">developer journey</span> <br />
                with us.
              </h2>
              <p className="text-indigo-200 text-sm leading-relaxed opacity-80">
                Join 10k+ developers showcasing their best work and finding world-class collaborators.
              </p>
            </div>

            <div className="relative z-10 mt-12">
              <div className="flex -space-x-3 mb-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0B0A5D] bg-gray-300 flex items-center justify-center text-[10px] text-black font-bold">
                    User
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-[#0B0A5D] bg-indigo-500 flex items-center justify-center text-[10px] font-bold">
                  +2k
                </div>
              </div>
              <p className="text-xs font-medium text-indigo-300">Trusted by developers worldwide</p>
            </div>

            {/* Subtle mesh overlay for the blue side */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" 
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")` }}>
            </div>
          </div>

          {/* RIGHT CONTENT: SIGN UP FORM */}
          <div className="w-full md:w-[60%] p-10 lg:p-14 bg-white">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-bold text-[#0B0A5D]">Create Account</h3>
              <p className="text-sm text-gray-500">
                Already a member? <span className="text-indigo-600 font-bold cursor-pointer hover:underline">Log In</span>
              </p>
            </div>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 ml-1">First Name</label>
                <input type="text" placeholder="John" className="input-style rounded-2xl px-5 py-3.5 outline-none text-sm" />
              </div>

              <div className="flex flex-col">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 ml-1">Last Name</label>
                <input type="text" placeholder="Doe" className="input-style rounded-2xl px-5 py-3.5 outline-none text-sm" />
              </div>

              <div className="flex flex-col sm:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 ml-1">Email Address</label>
                <input type="email" placeholder="john@example.com" className="input-style rounded-2xl px-5 py-3.5 outline-none text-sm" />
              </div>

              <div className="flex flex-col sm:col-span-2 relative">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 ml-1">Password</label>
                <input type="password" placeholder="••••••••" className="input-style rounded-2xl px-5 py-3.5 outline-none text-sm" />
                <i className="fa-solid fa-eye absolute right-5 top-[42px] text-gray-300 cursor-pointer hover:text-indigo-500"></i>
              </div>

              <div className="sm:col-span-2 mt-2">
                <label className="flex items-center text-sm text-gray-500 cursor-pointer group">
                  <input type="checkbox" className="mr-3 w-5 h-5 rounded-lg accent-indigo-600 border-gray-300" />
                  <span>I agree to the <span className="text-indigo-600 font-bold">Terms</span> and <span className="text-indigo-600 font-bold">Privacy Policy</span></span>
                </label>
              </div>

              <button className="sm:col-span-2 btn-main text-white py-4 rounded-2xl font-bold text-base mt-4">
                Create Account
              </button>
            </form>

            <div className="flex items-center my-8">
              <div className="flex-grow h-px bg-gray-100" />
              <span className="mx-4 text-[10px] font-black tracking-widest text-gray-300 uppercase">Or sign up with</span>
              <div className="flex-grow h-px bg-gray-100" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 border border-gray-200 py-3 rounded-2xl hover:bg-gray-50 transition-all">
                <i className="fa-brands fa-google text-[#EA4335]"></i>
                <span className="text-sm font-bold text-gray-700">Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 border border-gray-200 py-3 rounded-2xl hover:bg-gray-50 transition-all">
                <i className="fa-brands fa-github text-black"></i>
                <span className="text-sm font-bold text-gray-700">Github</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}