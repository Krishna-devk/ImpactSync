import React from 'react';
import { Link } from 'react-router-dom';
import { Globe2, Users, ShieldCheck, ArrowRight, Sparkles, Building } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-app-bg text-app-text font-sans">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-accent-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Navbar */}
      <nav className="w-full p-6 flex justify-between items-center relative z-10 max-w-7xl mx-auto border-b border-gray-100/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md shadow-primary-600/20">
            I
          </div>
          <span className="text-2xl font-heading font-extrabold tracking-tight text-app-text">
            ImpactSync
          </span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/login" className="text-app-muted font-medium hover:text-primary-600 transition-colors hidden sm:block">
            Log In
          </Link>
          <Link to="/register" className="btn-primary py-2.5 px-6 shadow-lg shadow-primary-600/20 text-sm">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 relative z-10 pt-24 pb-32">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700 mb-8 animate-fade-in text-sm font-semibold tracking-wide">
          <Sparkles className="w-4 h-4" />
          <span>AI-Powered Volunteer Matching</span>
        </div>
        
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-app-text max-w-5xl animate-fade-in stagger-1 leading-[1.1] mb-6">
          Connecting Skills to <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500">
            Real-World Impact
          </span>
        </h1>
        
        <p className="mt-6 text-xl text-app-muted max-w-2xl animate-fade-in stagger-2 leading-relaxed">
          The control panel for social good. Empowering NGOs with top-tier volunteers using AI-driven matching, verifiable trust scores, and measurable impact tracking.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-5 animate-fade-in stagger-3 w-full sm:w-auto px-4">
          <Link to="/register?role=ngo" className="px-8 py-4 bg-app-text text-white rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-gray-800 transition-all shadow-xl hover:-translate-y-1 w-full sm:w-auto text-lg">
            <Building className="w-5 h-5" /> I represent an NGO
          </Link>
          <Link to="/register?role=volunteer" className="px-8 py-4 bg-white text-app-text border-2 border-gray-200 rounded-xl font-semibold flex items-center justify-center gap-3 hover:border-gray-300 hover:bg-gray-50 transition-all shadow-sm hover:-translate-y-1 w-full sm:w-auto text-lg">
            <Users className="w-5 h-5" /> I want to Volunteer
          </Link>
        </div>
      </main>

      {/* Features */}
      <section className="py-24 bg-white relative z-10 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-app-text mb-4">Why ImpactSync?</h2>
            <p className="text-app-muted max-w-2xl mx-auto">We've replaced bidding wars and noisy job boards with intelligent matching and verifiable trust.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-app-bg border border-gray-100 hover:shadow-soft hover:border-primary-100 transition-all duration-300 group">
              <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-app-text">Smart AI Matching</h3>
              <p className="text-app-muted leading-relaxed">Our LLaMA-powered engine analyzes skills and tasks to ensure the absolute best fit for every mission, instantly.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-app-bg border border-gray-100 hover:shadow-soft hover:border-accent-100 transition-all duration-300 group">
              <div className="w-14 h-14 bg-accent-100 text-accent-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-app-text">Trust Scoring</h3>
              <p className="text-app-muted leading-relaxed">A reliable rating system built on completed tasks guarantees high-quality, dependable volunteer contributions.</p>
            </div>

            <div className="p-8 rounded-3xl bg-app-bg border border-gray-100 hover:shadow-soft hover:border-blue-100 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 text-app-text">Impact Estimation</h3>
              <p className="text-app-muted leading-relaxed">Automatically calculate and track the real-world social impact of every completed task to visualize your contribution.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
