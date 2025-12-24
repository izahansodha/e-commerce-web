import { Navigate, useNavigate } from "react-router-dom";
export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        
        {/* Header */}
        <h2 className="text-3xl font-bold text-gray-900 text-center">
          Welcome Back
        </h2>
        <p className="text-gray-500 text-center mt-2">
          Login to your account
        </p>

        {/* Form */}  
        <form className="mt-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="mt-1 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-1 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-900 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-gray-900" />
              Remember me
            </label>
            <a href="#" className="text-gray-600 hover:text-gray-900">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            onClick={() => navigate("/")}
            className="w-full py-3 bg-gray-900 text-white rounded-lg hover:bg-black transition font-medium"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <span className="text-gray-900 font-medium cursor-pointer">
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
}
