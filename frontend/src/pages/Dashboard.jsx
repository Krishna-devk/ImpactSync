import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/axios';
import { Star, Award, ShieldCheck, TrendingUp, CheckCircle, Clock, Users, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(storedUser));
    
    // Fetch some tasks to show
    api.get('/tasks').then(res => {
      setTasks(res.data.slice(0, 3)); // Just top 3 for dashboard
    }).catch(console.error);
  }, [navigate]);

  if (!user) return null;

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-app-text mb-2">Welcome back, {user.name.split(' ')[0]}!</h1>
        <p className="text-app-muted">Here's what's happening with your impact journey today.</p>
      </div>

      {user.role === 'volunteer' ? (
        <>
          {/* Top Stats Row - Volunteer */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 animate-fade-in">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-app-muted mb-1">Trust Score</p>
                <div className="flex items-end gap-2">
                  <h2 className="text-4xl font-bold text-app-text">{user.trustScore || 0}</h2>
                  <span className="text-sm text-app-muted mb-1">/ 100</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mt-4">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: `${Math.min(user.trustScore || 0, 100)}%` }}></div>
                </div>
              </div>
              <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-app-muted mb-1">Completed Tasks</p>
                <h2 className="text-4xl font-bold text-app-text">{user.completedTasks || 0}</h2>
                <p className="text-sm text-accent-600 font-medium mt-3 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> Keep it up!
                </p>
              </div>
              <div className="w-12 h-12 bg-accent-50 text-accent-600 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-app-muted mb-1">Achievements</p>
                <h2 className="text-xl font-bold text-app-text mb-3">Top Contributor</h2>
                <div className="flex gap-2">
                  <span className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center text-sm" title="Fast Delivery">⚡</span>
                  <span className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-sm" title="Team Player">🤝</span>
                  <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm" title="Expert">🌟</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Recommended Tasks */}
          <div className="mb-6 flex items-center justify-between animate-fade-in stagger-1">
            <h3 className="text-xl font-heading font-bold text-app-text flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" /> Recommended for You (AI Match)
            </h3>
            <Link to="/tasks" className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in stagger-2">
            {tasks.map(task => (
              <Link to={`/tasks/${task._id}`} key={task._id} className="card-lift p-6 flex flex-col h-full group">
                <div className="mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-accent-50 text-accent-700 uppercase tracking-wide mb-3">
                    <Star className="w-3.5 h-3.5" /> 92% Match
                  </span>
                  <h4 className="text-lg font-bold text-app-text mb-1 group-hover:text-primary-600 transition-colors line-clamp-1">{task.title}</h4>
                  <p className="text-sm text-app-muted line-clamp-2">{task.description}</p>
                </div>
                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {task.skillsRequired.slice(0, 3).map((skill, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-md font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-sm text-app-muted flex items-center gap-1"><Clock className="w-4 h-4" /> {task.estimatedTime}</span>
                    <span className="text-sm font-semibold text-primary-600 flex items-center gap-1">Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* NGO Dashboard */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 animate-fade-in">
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-soft">
              <p className="text-sm text-app-muted mb-1 font-medium">Tasks Posted</p>
              <h2 className="text-3xl font-bold text-app-text">12</h2>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-soft">
              <p className="text-sm text-app-muted mb-1 font-medium">Active Tasks</p>
              <h2 className="text-3xl font-bold text-primary-600">3</h2>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-soft">
              <p className="text-sm text-app-muted mb-1 font-medium">Completed</p>
              <h2 className="text-3xl font-bold text-app-text">9</h2>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-soft">
              <p className="text-sm text-app-muted mb-1 font-medium">Total Impact</p>
              <h2 className="text-3xl font-bold text-accent-600 flex items-center gap-1">1.2k <Users className="w-5 h-5 opacity-50" /></h2>
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl shadow-soft overflow-hidden animate-fade-in stagger-1">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-app-text">Recent Tasks</h3>
              <Link to="/post-task" className="px-4 py-2 bg-primary-50 text-primary-700 font-medium rounded-lg hover:bg-primary-100 transition-colors text-sm">
                + Post New Task
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="py-3 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="py-3 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="py-3 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Applicants</th>
                    <th className="py-3 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map(task => (
                    <tr key={task._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 px-6 font-medium text-app-text">{task.title}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                          task.status === 'open' ? 'bg-accent-50 text-accent-700' :
                          task.status === 'assigned' ? 'bg-yellow-50 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {task.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-app-muted">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4" /> {task.applicants?.length || 0}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Link to={`/tasks/${task._id}`} className="text-primary-600 hover:text-primary-800 font-medium text-sm">
                          Manage &rarr;
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {tasks.length === 0 && (
                    <tr>
                      <td colSpan="4" className="py-8 text-center text-app-muted">No tasks posted yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
};

export default Dashboard;
