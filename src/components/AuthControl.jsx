import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../features/auth/authSlice";

function AuthControl() {
  const dispatch = useDispatch();
  const { isLoggedIn, user } = useSelector((state) => state.auth);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (!name || !email) return alert("Please enter name and email");
    dispatch(login({ name, email }));
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8 transition-all">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Authentication Control
        </h1>

        {isLoggedIn ? (
          <div className="space-y-6">
            {/* User Card */}
            <div className="p-6 bg-blue-50 rounded-xl shadow-inner">
              <h2 className="text-xl font-semibold text-gray-900">
                Welcome, {user.name}! 👋
              </h2>
              <p className="text-gray-600 mt-1">{user.email}</p>
            </div>

            <button
              onClick={() => dispatch(logout())}
              className="w-full py-3 bg-red-500 text-white rounded-xl font-medium 
                         hover:bg-red-600 transition-all shadow-md"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Name Input */}
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none
                         focus:ring-2 focus:ring-blue-400"
            />

            {/* Email Input */}
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl shadow-sm focus:outline-none
                         focus:ring-2 focus:ring-blue-400"
            />

            {/* Login Button */}
            <button
              onClick={handleLogin}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium
                         hover:bg-blue-700 transition-all shadow-md"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AuthControl;
