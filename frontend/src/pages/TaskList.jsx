import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/axios';
import { Briefcase, Clock, Users, ArrowRight, Heart, Filter, ChevronDown, Sparkles } from 'lucide-react';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get('/tasks');
        setTasks(res.data);
      } catch (err) {
        console.error("Failed to fetch tasks", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-app-text mb-2">Impact Board</h1>
          <p className="text-app-muted">Find a cause you care about and apply your skills to make a real difference.</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-8 shadow-sm flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2 text-app-muted font-medium pr-4 border-r border-gray-200">
          <Filter className="w-5 h-5" /> Filters
        </div>
        <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium text-app-text flex items-center gap-2 transition-colors">
          Skills <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
        <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium text-app-text flex items-center gap-2 transition-colors">
          Time Commitment <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
        <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium text-app-text flex items-center gap-2 transition-colors">
          Category <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
        
        <div className="ml-auto flex items-center gap-3">
          <span className="text-sm text-app-muted">Sort by:</span>
          <select className="bg-transparent border-none font-medium text-app-text focus:ring-0 cursor-pointer outline-none">
            <option>AI Recommended ✨</option>
            <option>Newest</option>
            <option>Highest Impact</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task, index) => (
            <Link to={`/tasks/${task._id}`} key={task._id} className={`card-lift p-6 flex flex-col h-full group animate-fade-in stagger-${(index % 3) + 1}`}>
              <div className="mb-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-accent-50 text-accent-700 uppercase tracking-wide">
                    <Sparkles className="w-3.5 h-3.5" /> Top Match
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    task.status === 'open' ? 'bg-green-100 text-green-700' :
                    task.status === 'assigned' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {task.status}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-app-text mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors">{task.title}</h3>
                <p className="text-sm font-medium text-primary-600 mb-3">{task.createdBy?.name || 'NGO Partner'}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {task.skillsRequired.slice(0, 3).map((skill, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md font-medium border border-gray-200">
                      {skill}
                    </span>
                  ))}
                  {task.skillsRequired.length > 3 && (
                    <span className="text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md font-medium border border-gray-200">
                      +{task.skillsRequired.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-auto space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-app-muted">
                    <Clock className="w-4 h-4" /> {task.estimatedTime}
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-accent-600 bg-accent-50 px-2 py-1 rounded-md">
                    <Users className="w-4 h-4" /> {task.impactScore} Impact
                  </span>
                </div>
                
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-sm font-semibold text-app-text group-hover:text-primary-600 flex items-center gap-1 transition-colors">
                    View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
          
          {tasks.length === 0 && (
            <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-gray-200 border-dashed">
              <Briefcase className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-app-muted font-medium">No tasks available right now. Check back later!</p>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
};

export default TaskList;
