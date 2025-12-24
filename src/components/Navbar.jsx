import { Link, Navigate, useNavigate } from "react-router-dom";
export default function Navbar() {
  const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-gray-900">
          ShopEasy
        </h1>
        
        {/* Links */}
        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link className="text-gray-600 hover:text-gray-900 transition" to="/">
              Home
            </Link>
          </li>
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="hidden sm:inline-block px-4 py-2 border border-gray-900 rounded-md text-gray-900 hover:bg-gray-900 hover:text-white transition"
          >
            Login
          </Link>

          <button className="relative px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-black transition" onClick={()=> navigate("/cart")
          }>
            🛒
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white rounded-full px-1">
              
            </span>
          </button>
        </div>

      </div>
    </nav>
  );
}
