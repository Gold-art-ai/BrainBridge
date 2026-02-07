
export default function LoginPage() {
  return (
    <>
      {/* Tailwind CDN */}
      <script src="https://cdn.tailwindcss.com"></script>
      <link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

      <div className="min-h-screen flex font-sans">
        {/* LEFT SIDE */}
        <div className="w-1/2 bg-white flex flex-col justify-center px-20">
          
          {/* Gradient Logo */}
          <h1
            className="text-2xl font-bold mb-10 bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #08075C, #3A38DE, #0F0E62, #0B0A5D)",
            }}
          >
            BrainBridge
          </h1>

          <h2 className="text-3xl font-semibold mb-2">Sign in</h2>
          <p className="text-sm text-gray-500 mb-6">
            Don&apos;t have an account?{" "}
            <span className="text-blue-600 cursor-pointer">Create now</span>
          </p>

          <label className="text-sm mb-1">Username or email</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            className="border rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <label className="text-sm mb-1">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="border rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <div className="flex justify-between items-center mb-6">
            <label className="flex items-center text-sm">
              <input type="checkbox" className="mr-2" />
              Remember me
            </label>

            <span className="text-sm text-blue-600 cursor-pointer">
              Forgot Password?
            </span>
          </div>

          {/* Gradient Login Button */}
          <button
            className="text-white py-3 rounded-lg font-semibold mb-6"
            style={{
              background:
                "linear-gradient(90deg, #08075C, #3A38DE)",
            }}
          >
            Login
          </button>

          <div className="flex items-center mb-6">
            <div className="flex-grow h-px bg-gray-300" />
            <span className="mx-3 text-sm text-gray-400">OR</span>
            <div className="flex-grow h-px bg-gray-300" />
          </div>

          <button className="border py-3 rounded-lg mb-3 hover:bg-gray-50">
            Continue with Google
          </button>

          <button className="border py-3 rounded-lg hover:bg-gray-50">
            Continue with GitHub
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2 relative bg-[#0B0A5D] overflow-hidden flex items-center justify-center">
          
          {/* White circles */}
          <div className="absolute top-[-140px] right-[-140px] w-[420px] h-[420px] bg-white opacity-40 rounded-full"></div>
          <div className="absolute bottom-[-140px] left-[-140px] w-[420px] h-[420px] bg-white opacity-40 rounded-full"></div>

          {/* Card */}
          <div className="relative z-10 bg-white rounded-2xl shadow-xl p-8 w-[380px]">
            <h3 className="text-xl font-bold text-blue-700 mb-2">
              Build. Showcase. Connect.
            </h3>

            <p className="text-sm text-gray-600 mb-6">
              A developer hub for showcasing projects and connecting with
              collaborators and enterprises.
            </p>

            {/* Illustration placeholder */}
            <div className="h-40 bg-gray-100 rounded-lg mb-6 flex items-center justify-center text-gray-400">
              Illustration here
            </div>

            <button
              className="text-white px-6 py-2 rounded-full text-sm"
              style={{
                background:
                  "linear-gradient(90deg, #08075C, #3A38DE)",
              }}
            >
              Learn more
            </button>
          </div>

          {/* Bottom text */}
          <p className="absolute bottom-10 text-sm text-gray-300 z-10">
            A growing hub for developers
          </p>
        </div>
      </div>
    </>
  );
}
