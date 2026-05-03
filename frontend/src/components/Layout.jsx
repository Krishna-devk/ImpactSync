import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Briefcase, Users, Star, Settings, Bell, LogOut, Search } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, path, active }) => (
  <Link 
    to={path} 
    className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all font-medium ${
      active 
        ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600' 
        : 'text-app-muted hover:bg-gray-50 hover:text-app-text border-l-4 border-transparent'
    }`}
  >
    <Icon className="w-5 h-5" />
    {label}
  </Link>
);

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-app-bg overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            I
          </div>
          <span className="text-xl font-heading font-bold tracking-tight text-app-text">ImpactSync</span>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-4">Menu</div>
          <SidebarItem icon={Home} label="Overview" path="/dashboard" active={location.pathname === '/dashboard'} />
          <SidebarItem icon={Briefcase} label={user.role === 'ngo' ? "Manage Tasks" : "Find Tasks"} path="/tasks" active={location.pathname.startsWith('/tasks')} />
          {user.role === 'ngo' && (
            <SidebarItem icon={Users} label="Volunteers" path="/dashboard" active={false} />
          )}
          <SidebarItem icon={Star} label="Ratings" path="/dashboard" active={false} />
          
          <div className="mt-8 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-4">Settings</div>
          <SidebarItem icon={Settings} label="Settings" path="/dashboard" active={false} />
        </div>

        <div className="p-4 border-t border-gray-200">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-600 hover:bg-red-50 font-medium transition-all">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10 shadow-sm shadow-gray-100/50">
          <div className="flex items-center bg-gray-50 rounded-xl px-4 py-2.5 w-96 border border-gray-200 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
            <Search className="w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search tasks, NGOs..." className="bg-transparent border-none outline-none ml-3 w-full text-sm placeholder-gray-400 text-app-text" />
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative text-gray-400 hover:text-primary-600 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-app-text leading-tight">{user.name || 'User'}</p>
                <p className="text-xs text-app-muted capitalize">{user.role || 'Guest'}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold shadow-md shadow-primary-500/30">
                {user.name ? user.name.charAt(0) : 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
