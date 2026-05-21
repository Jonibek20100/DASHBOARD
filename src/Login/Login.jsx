import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({ fullname: '', course: 'Frontend', img: '' });

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6">
      {/* Animated Blobs */}
      <div className="blob top-10 left-10 animate-pulse"></div>
      <div className="blob bottom-10 right-10 animate-bounce" style={{ animationDuration: '8s' }}></div>

      <div className="glass-card w-full max-w-md p-10 relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
        
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
            Kirish
          </h2>
          <p className="text-gray-400 mt-2 text-sm">O'quvchi platformasiga xush kelibsiz</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onLogin(formData); }} className="space-y-6">
          <div className="space-y-2">
            <input 
              required
              className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-600"
              placeholder="F.I.SH"
              onChange={(e) => setFormData({...formData, fullname: e.target.value})}
            />
          </div>

          <select 
            className="w-full bg-[#0f172a] border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            onChange={(e) => setFormData({...formData, course: e.target.value})}
          >
            <option>Frontend</option>
            <option>Backend</option>
            <option>UX/UI Design</option>
          </select>

          <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-600/30 transition-all active:scale-95">
            Profilingizga o'tish →
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;