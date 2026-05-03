import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/axios';
import { Sparkles, Send, Info } from 'lucide-react';

const PostTask = () => {
  const navigate = useNavigate();
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await api.post('/tasks', { description });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to post task');
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-heading font-bold text-app-text mb-2">Post a New Task</h1>
          <p className="text-app-muted">Describe your mission. Our AI will automatically structure it, extract skills, and estimate the impact.</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-soft border border-gray-100 animate-fade-in stagger-1">
          {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100">{error}</div>}

          <div className="bg-blue-50 text-blue-800 p-5 rounded-xl text-sm flex gap-4 mb-8 border border-blue-100">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold mb-1 text-base">Just write naturally!</p>
              <p className="opacity-90">ImpactSync uses LLaMA to automatically organize your description, identify the required skills, and calculate a realistic social impact score so you don't have to fill out multiple complex fields.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="flex items-center justify-between font-medium text-app-text mb-2">
                <span>Task Description</span>
                <span className="text-xs text-app-muted flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" /> Be as detailed as possible
                </span>
              </label>
              <textarea
                required
                rows="8"
                className="input-field resize-none text-base leading-relaxed p-5"
                placeholder="Example: We need a skilled frontend developer to build a modern landing page in React for our upcoming charity marathon. It should take about 10 hours. The marathon aims to raise funds to provide clean water to 500 families..."
                value={description}
                onChange={e => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div className="flex justify-end gap-4">
              <button 
                type="button" 
                onClick={() => navigate('/dashboard')}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={loading || !description.trim()}
                className="btn-primary flex items-center gap-2 px-8"
              >
                {loading ? (
                  <>
                    <Sparkles className="w-5 h-5 animate-pulse" />
                    Processing with AI...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Generate & Post Task
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default PostTask;
