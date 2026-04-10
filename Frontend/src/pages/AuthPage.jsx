import React, { useState } from 'react';
import axios from 'axios';
import { useChat } from '../context/ChatContext';

const AuthPage = () => {
  const { setUser } = useChat();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const { data } = await axios.post('/api/users/login', { email, password });
        localStorage.setItem('wa_user', JSON.stringify(data));
        setUser(data);
      } else {
        const { data } = await axios.post('/api/users', { name, email, password });
        localStorage.setItem('wa_user', JSON.stringify(data));
        setUser(data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-[#f0f2f5] font-sans">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-wa-primary mb-6">
          {isLogin ? 'Login to WhatsApp' : 'Create an Account'}
        </h2>
        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <input 
              type="text" 
              placeholder="Full Name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-3 border border-gray-300 rounded focus:outline-none focus:border-wa-green"
              required
            />
          )}
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border border-gray-300 rounded focus:outline-none focus:border-wa-green"
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 border border-gray-300 rounded focus:outline-none focus:border-wa-green"
            required
          />
          <button 
            type="submit" 
            className="bg-wa-green text-white p-3 rounded font-bold hover:bg-opacity-90 transition-all"
            disabled={loading}
          >
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-wa-secondary">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span 
            className="text-wa-green cursor-pointer hover:underline"
            onClick={() => { setIsLogin(!isLogin); setError(''); }}
          >
            {isLogin ? 'Sign up' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
