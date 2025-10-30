import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    const { name, email, password } = formData;

    if (!name || !email || !password) {
      setMessage('⚠️ All fields are required');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find((user) => user.email === email);

    if (userExists) {
      setMessage('User already exists. Please login.');
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    setMessage('✅ Signup successful! You can now login.');

    setFormData({ name: '', email: '', password: '' });

    setTimeout(() => navigate('/login'), 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5e9dc] px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl p-8 border border-[#e6d3c3]">
        <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-6">
          Create Account
        </h2>
        <p className="text-center text-sm text-[#8d6e63] mb-6">
          Join the BagZon family and explore our latest collections ✨
        </p>

        <form className="space-y-4" onSubmit={handleSignup}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
          />

          <button
            type="submit"
            className="w-full bg-[#8d6e63] text-white py-3 rounded-lg font-medium hover:bg-[#6d4c41] transition duration-200 shadow-sm"
          >
            Sign Up
          </button>

          {message && (
            <p className="text-center text-sm mt-3 text-[#5d4037] font-medium">
              {message}
            </p>
          )}
        </form>

        <p className="text-center text-sm text-[#5d4037] mt-6">
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            className="text-[#8d6e63] font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
