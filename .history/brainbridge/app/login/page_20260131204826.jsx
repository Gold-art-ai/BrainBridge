export default function LoginPage() {
  return (
    <>
      {/* Tailwind CDN */}
      <script src="https://cdn.tailwindcss.com"></script>

      <div className="min-h-screen flex font-sans bg-white">
        {/* LEFT SIDE: Login Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-10 md:px-24 lg:px-32">
          
          {/* Logo */}
          <h1 className="text-2xl font-black text-[#08075C] mb-12 tracking-tight">
            BrainBridge
          </h1>

          <div className="mb-10">
            <h2 className="text-4xl font-bold text-[#0F0E62] mb-3">Sign in</h2>
            <p className="text-gray-400 text-sm">
              Don't have an account? <a href="#" className="text-[#3A38DE] underline underline-offset-4 font-bold">Create now</a>
            </p>
          </div>

          <form className="flex flex-col" onSubmit={(e) => e.preventDefault()}>
            <label className="text-xs font-semibold text-gray-400 mb-2 ml-1">Username or email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="border border-gray-100 bg-gray-50/50 rounded-xl px-4 py-3.5 mb-5 focus:ring-2 focus:ring-[#3A38DE]/20 focus:bg-white outline-none transition-all placeholder:text-gray-300"
            />

            <label className="text-xs font-semibold text-gray-400 mb-2 ml-1">Password</label>
            <div className="relative mb-2">
              <input
                type="password"
                placeholder="@#*%"
                className="w-full border border-gray-100 bg-gray-50/50 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-[#3A38DE]/20 focus:bg-white outline-none transition-all placeholder:text-gray-300"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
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
              className="text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#08075C]/20 transition-transform active:scale-[0.98]"
              style={{ background: "linear-gradient(90deg, #08075C, #3A38DE)" }}
            >
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-[10px] font-bold tracking-widest text-gray-300 uppercase">
              <span className="bg-white px-4">OR</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button className="flex items-center justify-center gap-3 border border-gray-100 py-3.5 rounded-full text-gray-500 font-bold text-sm hover:bg-gray-50 transition-colors">
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/pjax-loader.gif" className="hidden" /> {/* Placeholder for Google Icon */}
              <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Continue with Google
            </button>

            <button className="flex items-center justify-center gap-3 border border-gray-100 py-3.5 rounded-full text-gray-500 font-bold text-sm hover:bg-gray-50 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              Continue with GitHub
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Visual Hub */}
        <div className="hidden lg:flex w-1/2 relative bg-[#0B0A5D] overflow-hidden flex-col items-center justify-center">
          
          {/* Subtle Background Glows */}
          <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#3A38DE] opacity-20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#0F0E62] opacity-40 rounded-full blur-3xl"></div>

          {/* Content Wrapper */}
          <div className="relative z-10 flex flex-col items-center">
            
            {/* The Floating Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-10 w-[420px] mb-16 relative">
              <h3 className="text-3xl font-extrabold mb-4 tracking-tight leading-tight">
                <span className="text-[#08075C]">Build. </span>
                <span className="text-[#3A38DE]">Showcase. </span>
                <br />
                <span className="text-[#08075C]">Connect.</span>
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed mb-8 pr-10">
                A developer hub for showcasing projects and connecting with
                collaborators and enterprises.
              </p>

              <button
                className="text-white px-10 py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/20 active:scale-95 transition-transform"
                style={{ background: "linear-gradient(90deg, #08075C, #3A38DE)" }}
              >
                Learn more
              </button>
              
              {/* Note: You can place your illustration <img> here with absolute positioning 
                  to make it overlap the card exactly like the design. */}
            </div>

            <h3 className="text-white text-3xl font-bold tracking-tight mb-16 text-center">
              A growing hub for <span className="text-white/70 font-medium italic">developers</span>
            </h3>

            {/* Pagination Controls */}
            <div className="flex items-center gap-8 text-white/30">
              <button className="hover:text-white transition-colors text-xl">{"<"}</button>
              <div className="flex gap-3">
                <div className="w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_10px_white]"></div>
                <div className="w-2.5 h-2.5 bg-white/20 rounded-full"></div>
              </div>
              <button className="hover:text-white transition-colors text-xl">{">"}</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}