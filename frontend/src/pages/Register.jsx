import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';
import { Eye, EyeOff, User, Briefcase } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'volunteer', skills: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const role = params.get('role');
    if (role === 'ngo' || role === 'volunteer') {
      setFormData(prev => ({ ...prev, role }));
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean)
      };
      const res = await api.post('/auth/register', payload);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-app-bg">
      {/* Left side - Illustration / Hero */}
      <div className="hidden lg:flex lg:w-[60%] relative overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800 text-white flex-col justify-center px-16">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        
        <div className="relative z-10 max-w-2xl animate-fade-in">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl font-bold mb-8 border border-white/20">
            I
          </div>
          <h1 className="text-5xl lg:text-6xl font-heading font-extrabold tracking-tight leading-[1.1] mb-6">
            Begin Your <br/><span className="text-accent-500">Impact Journey.</span>
          </h1>
          <p className="text-xl text-primary-100 leading-relaxed max-w-xl">
            Whether you're an NGO looking for talent, or a professional wanting to give back, ImpactSync is your platform.
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-[40%] flex flex-col justify-center px-8 sm:px-16 lg:px-24 bg-white relative py-12 lg:py-0 overflow-y-auto">
        <div className="max-w-md w-full mx-auto animate-fade-in stagger-1 py-8">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">I</div>
            <span className="text-2xl font-heading font-bold text-app-text">ImpactSync</span>
          </div>

          <h2 className="text-3xl font-heading font-bold text-app-text mb-2">Create Account</h2>
          <p className="text-app-muted mb-8">Join the community and make a difference.</p>

          {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4 mb-2">
              <label className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.role === 'volunteer' ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-app-muted'}`}>
                <input type="radio" name="role" value="volunteer" checked={formData.role === 'volunteer'} onChange={e => setFormData({...formData, role: e.target.value})} className="hidden" />
                <User className={`w-6 h-6 mb-2 ${formData.role === 'volunteer' ? 'text-primary-600' : 'text-gray-400'}`} />
                <span className="font-medium text-sm">Volunteer</span>
              </label>
              <label className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.role === 'ngo' ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-app-muted'}`}>
                <input type="radio" name="role" value="ngo" checked={formData.role === 'ngo'} onChange={e => setFormData({...formData, role: e.target.value})} className="hidden" />
                <Briefcase className={`w-6 h-6 mb-2 ${formData.role === 'ngo' ? 'text-primary-600' : 'text-gray-400'}`} />
                <span className="font-medium text-sm">NGO</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{formData.role === 'ngo' ? 'Organization Name' : 'Full Name'}</label>
              <input 
                type="text" required 
                className="input-field"
                placeholder={formData.role === 'ngo' ? "e.g. Green Earth Foundation" : "e.g. Jane Doe"}
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
              <input 
                type="email" required 
                className="input-field"
                placeholder="you@example.com"
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} required 
                  className="input-field pr-12"
                  placeholder="••••••••"
                  value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
                />
                <button 
                  type="button" 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {formData.role === 'volunteer' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Skills (Comma separated)</label>
                <input 
                  type="text" 
                  className="input-field"
                  placeholder="React, Copywriting, Design..."
                  value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})}
                />
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 mt-4 text-lg">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-8 text-center text-app-muted">
            Already have an account? <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
