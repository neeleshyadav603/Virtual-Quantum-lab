import React, { useState } from 'react';
<<<<<<< HEAD
import { Mail, Lock, User, AlertCircle } from 'lucide-react';
import { login, register } from '../services/authService';

export default function AuthModal({ onAuthSuccess, onSwitchMode }) {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
=======
import { Mail, Lock, AlertCircle } from 'lucide-react';
import { login, register } from '../services/api';
import { storeAuthSession } from '../services/session';

function formatFieldName(field) {
  return String(field || 'field')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatAuthError(error) {
  const detail = error?.response?.data?.detail;

  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => {
        if (typeof item === 'string') {
          return item;
        }

        if (item && typeof item === 'object') {
          const field = Array.isArray(item.loc) ? item.loc[item.loc.length - 1] : null;
          const message = item.msg || item.message;

          if (field && message) {
            return `${formatFieldName(field)}: ${message}`;
          }

          if (message) {
            return message;
          }
        }

        return null;
      })
      .filter(Boolean);

    if (messages.length > 0) {
      return messages;
    }
  }

  if (typeof detail === 'string' && detail.trim()) {
    return [detail];
  }

  if (detail && typeof detail === 'object') {
    return ['Request validation failed. Please check your inputs and try again.'];
  }

  if (typeof error?.message === 'string' && error.message.trim()) {
    return [error.message];
  }

  return ['Authentication failed. Please try again.'];
}

export default function AuthModal({ onAuthSuccess }) {
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    fullName: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
<<<<<<< HEAD
    setError('');
=======
    setErrorMessages([]);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
<<<<<<< HEAD
    setError('');
=======
    setErrorMessages([]);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

    try {
      if (mode === 'login') {
        const response = await login(formData.email, formData.password);
<<<<<<< HEAD
        localStorage.setItem('token', response.access_token);
        localStorage.setItem('user', JSON.stringify(response.user));
=======
        storeAuthSession(response);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        onAuthSuccess(response);
      } else {
        const response = await register(
          formData.email,
          formData.username,
          formData.password,
          formData.fullName
        );
<<<<<<< HEAD
        localStorage.setItem('token', response.access_token);
        localStorage.setItem('user', JSON.stringify(response.user));
        onAuthSuccess(response);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed');
=======
        storeAuthSession(response);
        onAuthSuccess(response);
      }
    } catch (err) {
      setErrorMessages(formatAuthError(err));
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-300 via-dark-200 to-dark-300 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
<<<<<<< HEAD
          <h1 className="text-4xl font-bold text-white mb-2">🚀 Quantum Lab</h1>
=======
          <h1 className="text-4xl font-bold text-white mb-2">Quantum Lab</h1>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
          <p className="text-gray-400">Cloud Quantum Circuit Designer</p>
        </div>

        {/* Auth Card */}
        <div className="bg-dark-100 rounded-xl border border-dark-300 shadow-2xl p-8">
          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            <button
<<<<<<< HEAD
              onClick={() => { setMode('login'); setError(''); }}
=======
              onClick={() => { setMode('login'); setErrorMessages([]); }}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                mode === 'login'
                  ? 'bg-quantum-primary text-dark-300'
                  : 'bg-dark-200 text-gray-400 hover:text-white'
              }`}
            >
              Login
            </button>
            <button
<<<<<<< HEAD
              onClick={() => { setMode('register'); setError(''); }}
=======
              onClick={() => { setMode('register'); setErrorMessages([]); }}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                mode === 'register'
                  ? 'bg-quantum-primary text-dark-300'
                  : 'bg-dark-200 text-gray-400 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          {/* Error */}
<<<<<<< HEAD
          {error && (
            <div className="bg-red-900 border border-red-700 rounded-lg p-3 mb-4 flex items-start gap-2">
              <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-200 text-sm">{error}</p>
=======
          {errorMessages.length > 0 && (
            <div className="bg-red-900 border border-red-700 rounded-lg p-3 mb-4 flex items-start gap-2">
              <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
              <div className="text-red-200 text-sm space-y-1">
                {errorMessages.map((message) => (
                  <p key={message}>{message}</p>
                ))}
              </div>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-sm text-gray-300 mb-2">Username</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full bg-dark-200 border border-dark-300 rounded-lg px-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-quantum-primary"
                    placeholder="quantum_researcher"
<<<<<<< HEAD
=======
                    minLength={3}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-dark-200 border border-dark-300 rounded-lg px-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-quantum-primary"
                    placeholder="John Doe"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm text-gray-300 mb-2">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-3 text-gray-500" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-dark-200 border border-dark-300 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-quantum-primary"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3 text-gray-500" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-dark-200 border border-dark-300 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-quantum-primary"
<<<<<<< HEAD
                  placeholder="••••••••"
=======
                  placeholder="Password"
                  minLength={8}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-quantum-primary to-quantum-secondary text-dark-300 font-bold py-2 rounded-lg hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Processing...' : mode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-gray-500 text-sm mt-6">
            {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
            <button
<<<<<<< HEAD
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
=======
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setErrorMessages([]);
              }}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
              className="text-quantum-primary ml-1 hover:underline"
            >
              {mode === 'login' ? 'Register' : 'Login'}
            </button>
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="text-gray-400">
<<<<<<< HEAD
            <div className="text-2xl mb-1">🔬</div>
            <p className="text-xs">Quantum Design</p>
          </div>
          <div className="text-gray-400">
            <div className="text-2xl mb-1">⚡</div>
            <p className="text-xs">Simulate</p>
          </div>
          <div className="text-gray-400">
            <div className="text-2xl mb-1">💾</div>
=======
            <div className="text-2xl mb-1 font-mono">Q</div>
            <p className="text-xs">Quantum Design</p>
          </div>
          <div className="text-gray-400">
            <div className="text-2xl mb-1 font-mono">Run</div>
            <p className="text-xs">Simulate</p>
          </div>
          <div className="text-gray-400">
            <div className="text-2xl mb-1 font-mono">DB</div>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
            <p className="text-xs">Save & Share</p>
          </div>
        </div>
      </div>
    </div>
  );
}
