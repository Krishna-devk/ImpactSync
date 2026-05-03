import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/axios';
import { Clock, Users, ArrowLeft, CheckCircle, User, Star, Sparkles, Building, Briefcase } from 'lucide-react';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [matches, setMatches] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applyText, setApplyText] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));

    const fetchData = async () => {
      try {
        const res = await api.get('/tasks');
        const found = res.data.find(t => t._id === id);
        setTask(found);

        if (found && storedUser) {
          const parsedUser = JSON.parse(storedUser);
          if (parsedUser.role === 'ngo' && found.createdBy._id === parsedUser.id) {
            const matchRes = await api.get(`/tasks/${id}/matches`);
            setMatches(matchRes.data);
          }
        }
      } catch (err) {
        console.error("Error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleApply = async () => {
    try {
      await api.post(`/tasks/${id}/apply`);
      alert("Application sent successfully!");
      navigate('/tasks');
    } catch (err) {
      alert(err.response?.data?.error || "Failed to apply");
    }
  };

  const handleAssign = async (volunteerId) => {
    try {
      await api.post(`/tasks/${id}/assign`, { volunteerId });
      alert("Task assigned!");
      window.location.reload();
    } catch (err) {
      alert("Failed to assign");
    }
  };

  const handleComplete = async () => {
    try {
      await api.post(`/tasks/${id}/complete`);
      alert("Task completed!");
      window.location.reload();
    } catch (err) {
      alert("Failed to complete task");
    }
  };

  if (loading) return (
    <Layout>
      <div className="py-20 flex justify-center"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div></div>
    </Layout>
  );
  
  if (!task) return (
    <Layout>
      <div className="p-8 text-center text-app-muted">Task not found</div>
    </Layout>
  );

  const isCreator = user?.role === 'ngo' && task.createdBy._id === user?.id;
  const isAssignedToMe = task.assignedTo === user?.id;

  return (
    <Layout>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-app-muted hover:text-app-text mb-6 transition-colors font-medium text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to tasks
      </button>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Column - Main Content */}
        <div className="flex-1 w-full space-y-6">
          <div className="bg-white rounded-2xl p-8 shadow-soft border border-gray-100 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                task.status === 'open' ? 'bg-green-100 text-green-700' :
                task.status === 'assigned' ? 'bg-yellow-100 text-yellow-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {task.status}
              </span>
              <span className="text-sm font-medium text-app-muted flex items-center gap-1">
                <Clock className="w-4 h-4" /> Posted recently
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-heading font-extrabold text-app-text mb-6">{task.title}</h1>
            
            <div className="flex flex-wrap gap-4 text-sm font-medium text-app-text mb-8 border-y border-gray-100 py-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" /> Time: {task.estimatedTime}
              </div>
              <div className="w-px h-5 bg-gray-200 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-accent-600">
                <Users className="w-5 h-5" /> Impact: {task.impactScore} People
              </div>
              <div className="w-px h-5 bg-gray-200 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-primary-600">
                <Briefcase className="w-5 h-5" /> {task.impactCategory}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-heading font-bold text-app-text mb-4">Task Description</h2>
              <div className="text-app-muted leading-relaxed whitespace-pre-wrap text-lg">
                {task.description}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-heading font-bold text-app-text mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {task.skillsRequired.map((skill, i) => (
                  <span key={i} className="px-4 py-2 bg-gray-50 border border-gray-200 text-app-text rounded-xl font-medium text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AI Matches for NGO View */}
          {isCreator && task.status === 'open' && (
            <div className="animate-fade-in stagger-1">
              <h2 className="text-2xl font-heading font-bold text-app-text mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary-500" /> Smart Applicant Matches
              </h2>
              {matches.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center text-app-muted shadow-soft">
                  No applicants yet. We'll match volunteers as they apply.
                </div>
              ) : (
                <div className="space-y-4">
                  {matches.map((match, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-soft flex flex-col sm:flex-row justify-between items-center gap-6">
                      <div className="flex-1 w-full">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold shadow-md">
                            {match.user.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-bold text-app-text text-lg leading-tight">{match.user.name}</h3>
                            <div className="flex items-center gap-2 text-sm mt-1">
                              <span className="flex items-center gap-1 text-yellow-600 font-medium">
                                <Star className="w-4 h-4 fill-yellow-600" /> {match.user.trustScore} Trust
                              </span>
                              <span className="text-gray-300">•</span>
                              <span className="text-app-muted">{match.user.completedTasks} tasks</span>
                            </div>
                          </div>
                          <span className="ml-auto text-xs px-3 py-1 bg-primary-50 text-primary-700 rounded-full font-bold border border-primary-100">
                            {match.score} Score
                          </span>
                        </div>
                        <p className="text-sm text-app-muted mt-3 line-clamp-1"><strong>Skills:</strong> {match.user.skills.join(', ')}</p>
                      </div>
                      <button 
                        onClick={() => handleAssign(match.user._id)}
                        className="btn-primary whitespace-nowrap w-full sm:w-auto"
                      >
                        Assign Task
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column - Sticky Panel */}
        <div className="w-full lg:w-80 shrink-0 space-y-6 lg:sticky lg:top-24 animate-fade-in stagger-2">
          
          {/* NGO Info Card */}
          <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">About the NGO</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-app-text">{task.createdBy?.name || 'Organization'}</h4>
                <p className="text-sm text-app-muted">Verified Partner</p>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm text-app-muted flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> 4.9 Rating
              </p>
            </div>
          </div>

          {/* Action / Apply Panel */}
          {user?.role === 'volunteer' && task.status === 'open' && !task.applicants.includes(user.id) && (
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100">
              <div className="bg-primary-50 rounded-xl p-4 border border-primary-100 mb-6">
                <h3 className="font-bold text-primary-800 flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-primary-600" /> Why You're a Fit
                </h3>
                <ul className="space-y-2 text-sm text-primary-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" /> Strong match in required skills
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" /> High trust score on platform
                  </li>
                </ul>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-app-text mb-1">Availability / Message</label>
                <textarea 
                  rows="3" 
                  className="input-field resize-none text-sm"
                  placeholder="I can start this weekend..."
                  value={applyText}
                  onChange={e => setApplyText(e.target.value)}
                ></textarea>
              </div>

              <button onClick={handleApply} className="btn-primary w-full text-lg shadow-lg">
                Submit Application
              </button>
            </div>
          )}

          {user?.role === 'volunteer' && task.applicants.includes(user.id) && task.status === 'open' && (
            <div className="bg-accent-50 rounded-2xl p-6 border border-accent-200 text-center shadow-soft">
              <div className="w-12 h-12 bg-white text-accent-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-accent-800 mb-1">Application Sent</h3>
              <p className="text-sm text-accent-700">The NGO is reviewing candidates. You'll be notified if selected.</p>
            </div>
          )}

          {isCreator && task.status === 'assigned' && (
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100">
              <h3 className="font-bold text-app-text mb-4">Task Management</h3>
              <button onClick={handleComplete} className="btn-primary w-full bg-accent-600 hover:bg-accent-700 shadow-accent-600/20 flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" /> Mark as Completed
              </button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default TaskDetail;
