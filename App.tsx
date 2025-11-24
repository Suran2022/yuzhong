import React, { useState, useEffect } from 'react';
import { ViewState, User, Category, Job } from './types';
import { CATEGORIES, MOCK_JOBS, MOCK_USER } from './constants';
import JobCard from './components/JobCard';
import JobDetail from './components/JobDetail';
import Sidebar from './components/Sidebar';
import LoginView from './components/LoginView';
import CookieBanner from './components/CookieBanner';
import { Search } from 'lucide-react';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>('HOME');
  const [user, setUser] = useState<User | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>(Category.DESIGN);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showCookieConsent, setShowCookieConsent] = useState(false);

  useEffect(() => {
    // Check if user has visited before
    const hasVisited = localStorage.getItem('yuzhong_visited');
    if (!hasVisited) {
      setShowCookieConsent(true);
    }
  }, []);

  const handleCookieAccept = () => {
    localStorage.setItem('yuzhong_visited', 'true');
    setShowCookieConsent(false);
  };

  const handleLoginSuccess = () => {
    setUser(MOCK_USER);
    // If we were in detail view (triggered by auth guard if any), stay there, otherwise home
    // For now, default back to previous state or Home. Since simple flow:
    setViewState('HOME');
  };

  const handleJobClick = (job: Job) => {
    setSelectedJob(job);
    setViewState('DETAIL');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setSelectedJob(null);
    setViewState('HOME');
  };

  const filteredJobs = activeCategory 
    ? MOCK_JOBS.filter(job => job.type === activeCategory)
    : MOCK_JOBS;

  if (viewState === 'LOGIN') {
    return (
      <LoginView 
        onLoginSuccess={handleLoginSuccess}
        onCancel={() => setViewState('HOME')} 
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900 font-sans">
      
      {/* Header */}
      <header className="bg-white border-b border-neutral-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={handleBackToHome}>
                <div className="w-8 h-8 bg-olive-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">与</div>
                <span className="font-bold text-xl tracking-tight text-neutral-900">与众 <span className="text-olive-500 text-sm font-normal">YuZhong</span></span>
            </div>
            
            {viewState === 'DETAIL' ? (
               /* Detail View Header: Show Categories as Navigation */
               <nav className="hidden md:flex items-center gap-6 h-full">
                  {CATEGORIES.map(category => (
                      <button
                        key={category}
                        onClick={() => {
                          setActiveCategory(category);
                          handleBackToHome();
                        }}
                        className={`text-sm font-medium transition-colors hover:text-olive-600 ${
                          category === selectedJob?.type ? 'text-olive-600' : 'text-neutral-500'
                        }`}
                      >
                        {category}
                      </button>
                  ))}
               </nav>
            ) : (
               /* Home View Header: Show Search */
               <div className="hidden md:flex items-center bg-neutral-100 rounded-full px-4 py-1.5 w-64 border border-transparent focus-within:border-olive-300 transition-colors">
                   <Search size={16} className="text-neutral-400" />
                   <input type="text" placeholder="搜索技能或需求..." className="bg-transparent border-none outline-none text-sm ml-2 w-full text-neutral-700 placeholder-neutral-400"/>
               </div>
            )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Content Area (8 Cols) */}
        <div className="lg:col-span-8">
            
            {viewState === 'HOME' && (
              <>
                {/* Categories Navigation (Only on Home View) */}
                <nav className="flex items-center gap-8 mb-8 overflow-x-auto no-scrollbar border-b border-neutral-200 pb-1">
                    {CATEGORIES.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`text-base font-medium whitespace-nowrap pb-3 border-b-2 transition-colors ${
                                activeCategory === category 
                                ? 'text-olive-700 border-olive-600' 
                                : 'text-neutral-500 border-transparent hover:text-neutral-800'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </nav>

                {/* Job Feed */}
                <div className="space-y-2">
                    {filteredJobs.length > 0 ? (
                        filteredJobs.map(job => (
                            <JobCard key={job.id} job={job} onClick={() => handleJobClick(job)} />
                        ))
                    ) : (
                        <div className="text-center py-20 text-neutral-400">
                            暂无该分类下的需求
                        </div>
                    )}
                </div>
              </>
            )}

            {viewState === 'DETAIL' && selectedJob && (
                <JobDetail job={selectedJob} onBack={handleBackToHome} />
            )}
        </div>

        {/* Right Column: User Sidebar (4 Cols) - Always visible on Desktop */}
        <div className="lg:col-span-4 hidden lg:block">
            <Sidebar 
                user={user} 
                onLoginClick={() => setViewState('LOGIN')} 
                onLogoutClick={() => setUser(null)}
            />
        </div>

        {/* Mobile Sticky CTA if not logged in */}
        {!user && (
            <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
                <button 
                    onClick={() => setViewState('LOGIN')}
                    className="bg-olive-600 text-white px-8 py-3 rounded-full shadow-lg font-bold"
                >
                    登录 / 注册
                </button>
            </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 mt-auto py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-neutral-400">
            <p className="mb-2">&copy; 2024 与众 YuZhong Platform. All rights reserved.</p>
            <p>ICP备案号：京ICP备12345678号-1 | 客服电话：400-123-4567</p>
        </div>
      </footer>

      {/* Overlays */}
      {showCookieConsent && <CookieBanner onAccept={handleCookieAccept} />}

    </div>
  );
};

export default App;