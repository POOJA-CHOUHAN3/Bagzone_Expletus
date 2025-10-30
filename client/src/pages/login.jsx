import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (foundUser) {
      alert('Login successful!');
      navigate('/');
    } else {
      navigate('/404');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5e9dc] px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl p-8 border border-[#e6d3c3]">
        <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-6">
          Welcome Back
        </h2>
        <p className="text-center text-sm text-[#8d6e63] mb-6">
          Login to continue your BagZon experience
        </p>

        <form className="space-y-4" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
          />
          <button
            type="submit"
            className="w-full bg-[#8d6e63] text-white py-3 rounded-lg font-medium hover:bg-[#6d4c41] transition duration-200 shadow-sm"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-[#5d4037] mt-6">
          Don’t have an account?{' '}
          <span
            onClick={() => navigate('/signup')}
            className="text-[#8d6e63] font-semibold cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
