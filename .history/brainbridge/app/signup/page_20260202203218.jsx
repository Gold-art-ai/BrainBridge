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
    ['username', 'firstName', 'lastName'].forEach(f => {
      if (!formData[f].trim()) newErrors[f] = "Required";
    });
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Mismatch";
    setErrors(newErrors);
  };

  const handleChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: false }));
  };

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />

      <style dangerouslySetInnerHTML={{ __html: `
        /* Grid Pattern & Circular Background Overlay */
        .page-wrapper {
          min-height: 100vh;
          background-color: #ffffff;
          background-image: 
            linear-gradient(#f0f0f0 1px, transparent 1px),
            linear-gradient(90deg, #f0f0f0 1px, transparent 1px);
          background-size: 40px 40px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .circle-overlay {
          position: absolute;
          right: -10%;
          top: 50%;
          transform: translateY(-50%);
          width: 800px;
          height: 800px;
          background: radial-gradient(circle, #e0f2f1 0%, transparent 70%);
          border-radius: 50%;
          border: 60px solid rgba(224, 242, 241, 0.4);
          z-index: 1;
        }

        .inner-circle {
          position: absolute;
          right: 5%;
          top: 50%;
          transform: translateY(-50%);
          width: 500px;
          height: 500px;
          border: 40px solid rgba(224, 242, 241, 0.6);
          border-radius: 50%;
          z-index: 1;
        }

        /* Input Focus: Text black, Background White */
        .input-field {
          background: #fdfdfd;
          color: #9ca3af;
          transition: all 0.2s;
          border: 1px solid #e5e7eb;
        }
        .input-field:focus {
          color: #000000 !important;
          background: #ffffff !important;
          border-color: #08075C !important;
          box-shadow: 0 4px 12px rgba(8, 7, 92, 0.05);
        }

        .btn-main {
          background: linear-gradient(90deg, #08075C, #3A38DE);
          box-shadow: 0 10px 25px rgba(8, 7, 92, 0.2);
        }

        .main-card {
          z-index: 10;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 2rem;
          box-shadow: 0 40px 100px -20px rgba(0,0,0,0.1);
        }

        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
      `}} />

      <div className="page-wrapper px-6 py-12">
        {/* Background Elements */}
        <div className="circle-overlay"></div>
        <div className="inner-circle"></div>

        <div className="main-card w-full max-w-5xl flex flex-col md:flex-row overflow-hidden border border-gray-100">
          
          {/* LEFT: FORM SIDE */}
          <div className="w-full md:w-1/2 p-8 lg:p-14 bg-white/80">
            <h1 className="text-2xl font-bold mb-8 text-[#08075C]" style={{ fontFamily: "'Playpen Sans', cursive" }}>
              BrainBridge
            </h1>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Create an account</h2>
            <p className="text-sm text-gray-400 mb-8">Already have an account? <Link href="/login" className="text-indigo-600 underline font-semibold">Login</Link></p>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Username</label>
                <input type="text" value={formData.username} onChange={(e) => handleChange(e, 'username')}
                  className={`input-field w-full rounded-xl px-4 py-3 outline-none ${errors.username ? 'border-red-500 animate-shake' : ''}`} />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">First Name</label>
                  <input type="text" value={formData.firstName} onChange={(e) => handleChange(e, 'firstName')}
                    className="input-field w-full rounded-xl px-4 py-3 outline-none" />
                </div>
                <div className="flex-1">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Last Name</label>
                  <input type="text" value={formData.lastName} onChange={(e) => handleChange(e, 'lastName')}
                    className="input-field w-full rounded-xl px-4 py-3 outline-none" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">E-mail</label>
                <input type="email" value={formData.email} onChange={(e) => handleChange(e, 'email')}
                  className={`input-field w-full rounded-xl px-4 py-3 outline-none ${errors.email ? 'border-red-500 animate-shake' : ''}`} />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Password</label>
                <input type="password" value={formData.password} onChange={(e) => handleChange(e, 'password')}
                  className="input-field w-full rounded-xl px-4 py-3 outline-none" />
                <div className="flex gap-2 mt-2">
                  <Req met={requirements.length} /> <Req met={requirements.upper} /> <Req met={requirements.number} /> <Req met={requirements.special} />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Confirm Password</label>
                <input type="password" value={formData.confirmPassword} onChange={(e) => handleChange(e, 'confirmPassword')}
                  className={`input-field w-full rounded-xl px-4 py-3 outline-none ${errors.confirmPassword ? 'border-red-500 animate-shake' : ''}`} />
              </div>

              <button onClick={handleSignUp} className="btn-main w-full text-white py-4 rounded-xl font-bold mt-4 hover:brightness-110 active:scale-[0.98] transition-all">
                Create Account
              </button>
            </div>
          </div>

          {/* RIGHT: ILLUSTRATION SIDE (Reference-inspired) */}
          <div className="hidden md:flex w-1/2 bg-[#f8fdfc] items-center justify-center p-12 relative overflow-hidden">
             {/* Abstract Laptop Illustration Box */}
             <div className="relative z-10 w-full aspect-square bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center border border-teal-50">
                <i className="fa-solid fa-laptop-code text-8xl text-teal-200 mb-6"></i>
                <h3 className="text-xl font-bold text-teal-800 text-center">Build your legacy</h3>
                <p className="text-sm text-teal-600 text-center mt-2 leading-relaxed">Join the hub where developers showcase real projects.</p>
             </div>
             {/* Background decorative circles to match ref 2 */}
             <div className="absolute top-[-10%] right-[-10%] w-64 h-64 border-[30px] border-teal-100/30 rounded-full"></div>
             <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 border-[20px] border-teal-100/20 rounded-full"></div>
          </div>

        </div>
      </div>
    </>
  );
}

function Req({ met }) {
  return <div className={`h-1.5 flex-1 rounded-full transition-all ${met ? 'bg-green-500' : 'bg-gray-200'}`} />;
}