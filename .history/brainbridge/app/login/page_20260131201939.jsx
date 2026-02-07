import React from 'react';
import { Github, Chrome, Eye } from 'lucide-react';

// --- Local Component for the Right-Side Card ---
const InfoCard = () => (
  <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-[400px] text-left relative z-10">
    <h2 className="text-3xl font-extrabold mb-4 tracking-tight leading-tight">
      <span className="text-[#08075C]">Build. </span>
      <span className="text-[#3A38DE]">Showcase. </span>
      <br />
      <span className="text-[#08075C]">Connect.</span>
    </h2>
    <p className="text-slate-500 mb-8 leading-relaxed text-sm">
      A developer hub for showcasing projects and connecting with 
      collaborators and enterprises.
    </p>
    <button className="bg-gradient-to-r from-[#0F0E62] to-[#3A38DE] text-white px-10 py-3 rounded-xl font-semibold hover:opacity-90 transition-all text-sm">
      Learn more
    </button>
  </div>
);

// --- Main Login Page ---
export default function LoginPage() {
  return (
    <main className="flex min-h-screen bg-white selection:bg-[#3A38DE]/20">
      
      {/* LEFT SIDE: LOGIN FORM */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center px-8 md:px-24 py-12">
        <div className="mb-10">
          {/* Brand Logo */}
          <h1 className="text-2xl font-black text-[#08075C] mb-12 tracking-tight">
            BrainBridge
          </h1>
          <h2 className="text-4xl font-bold text-[#0F0E62] mb-3">Sign in</h2>
          <p className="text-gray-400 text-sm font-medium">
            Don't have an account? <a href="#" className="text-[#3A38DE] underline underline-offset-4 font-bold">Create now</a>
          </p>
        </div>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-400 ml-1">Username or email</label>
            <input 
              type="email" 
              placeholder="example@gmail.com" 
              className="w-full p-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-[#3A38DE]/20 outline-none transition-all placeholder:text-gray-300"
            />
          </div>

          <div className="space-y-2 relative">
            <label className="block text-xs font-semibold text-gray-400 ml-1">Password</label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="@#*%" 
                className="w-full p-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-[#3A38DE]/20 outline-none transition-all placeholder:text-gray-300"
              />
              <Eye className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 cursor-pointer w-5 h-5 hover:text-gray-500 transition-colors" />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center text-gray-400 text-xs cursor-pointer select-none group">
              <input type="checkbox" className="mr-2 w-4 h-4 rounded border-gray-300 accent-[#3A38DE] cursor-pointer" />
              <span className="group-hover:text-gray-500 transition-colors">Remember me</span>
            </label>
            <a href="#" className="text-[#3A38DE] text-xs font-bold underline underline-offset-4 hover:text-[#08075C] transition-colors">
              Forgot Password?
            </a>
          </div>

          <button className="w-full py-4 bg-[#0B0A5D] text-white rounded-xl font-bold text-lg hover:bg-[#08075C] transition-all shadow-lg shadow-[#08075C]/10 active:scale-[0.98]">
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100"></div>
          </div>
          <div className="relative flex justify-center text-[10px] tracking-widest font-bold">
            <span className="bg-white px-4 text-gray-300 uppercase">OR</span>
          </div>
        </div>

        {/* Social Logins */}
        <div className="space-y-3">
          <button className="w-full flex items-center justify-center gap-3 p-4 border border-gray-100 rounded-full hover:bg-gray-50 transition-all group active:scale-[0.99]">
            <Chrome className="w-5 h-5 text-red-500" />
            <span className="text-gray-500 font-bold text-sm">Continue with Google</span>
          </button>
          <button className="w-full flex items-center justify-center gap-3 p-4 border border-gray-100 rounded-full hover:bg-gray-50 transition-all group active:scale-[0.99]">
            <Github className="w-5 h-5 text-gray-800" />
            <span className="text-gray-500 font-bold text-sm">Continue with Github</span>
          </button>
        </div>
      </div>

      {/* RIGHT SIDE: ILLUSTRATION & INFO */}
      <div className="hidden lg:flex lg:w-[55%] bg-[#0B0A5D] relative flex-col items-center justify-center overflow-hidden">
        
        {/* Background Decorative Gradients */}
        <div className="absolute top-[-10%] right-[-10%] w-[700px] h-[700px] bg-[#3A38DE] opacity-20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#0F0E62] opacity-40 rounded-full blur-[100px]" />

        <div className="relative z-10 flex flex-col items-center w-full px-12">
          
          {/* Card Container */}
          <div className="mb-20 relative group">
            {/* PRO-TIP: Place your illustration <img> here with:
                className="absolute -right-12 -top-12 w-48 z-20"
                to get that overlapping look!
            */}
            <InfoCard />
          </div>
          
          <h3 className="text-white text-3xl font-bold tracking-tight mb-20 text-center">
            A growing hub for <span className="text-white/70 font-medium">developers</span>
          </h3>

          {/* Slider Controls */}
          <div className="flex items-center gap-8 text-white/30">
            <button className="hover:text-white transition-colors text-xl font-light">{"<"}</button>
            <div className="flex gap-3">
              <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
              <div className="w-2.5 h-2.5 bg-white/20 rounded-full"></div>
            </div>
            <button className="hover:text-white transition-colors text-xl font-light">{">"}</button>
          </div>
        </div>
      </div>
    </main>
  );
}