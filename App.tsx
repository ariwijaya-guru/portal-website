
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PortfolioPage from './pages/PortfolioPage';
import TeachingPage from './pages/TeachingPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import { useTheme } from './hooks/useTheme';
import type { Page, Project, Article, MusicWork, TimelineEvent, SiteConfig, Message, Ebook, LearningVideo } from './types';
import { Home, User, BookOpen, Mail } from 'lucide-react';
import { SKILLS, INITIAL_SITE_CONFIG } from './constants';
import { supabase } from './lib/supabaseClient';


const NavItem: React.FC<{
  page: Page;
  label: string;
  // FIX: Replace JSX.Element with React.ReactElement to avoid global JSX namespace issues.
  // FIX: Cast React.ReactElement to allow cloning with className prop.
  icon: React.ReactElement<any>;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}> = ({ page, label, icon, currentPage, setCurrentPage }) => {
  const isActive = currentPage === page;

  return (
    <button
      onClick={() => setCurrentPage(page)}
      className="flex flex-col items-center justify-center flex-1 h-full transition-colors duration-300 pt-2 pb-1 focus:outline-none group"
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
    >
      {React.cloneElement(icon, {
        className: `w-6 h-6 mb-1 transition-colors duration-300 ${isActive ? 'text-indigo-600 dark:text-amber-400' : 'text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-amber-400'}`
      })}
      <span className={`text-xs transition-colors duration-300 ${isActive ? 'text-indigo-600 dark:text-amber-400 font-semibold' : 'text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-amber-400'}`}>
        {label}
      </span>
    </button>
  );
};

const BottomNav: React.FC<{ currentPage: Page; setCurrentPage: (page: Page) => void; siteConfig: SiteConfig }> = ({ currentPage, setCurrentPage, siteConfig }) => {
    const navItems = [
        { page: 'home' as Page, label: 'Beranda', icon: <Home /> },
        { page: 'about' as Page, label: 'Tentang', icon: <User /> },
        // Portfolio is the central FAB
        { page: 'teaching' as Page, label: 'Mengajar', icon: <BookOpen /> },
        { page: 'contact' as Page, label: 'Kontak', icon: <Mail /> },
    ];

    const portfolioItem = {
        page: 'portfolio' as Page,
        label: 'Portofolio',
        icon: <img src={siteConfig.logoUrl} alt="Portofolio" />
    };

    const isPortfolioActive = currentPage === portfolioItem.page;

    return (
        <div className="md:hidden fixed bottom-1 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm">
            <nav className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50">
                <div className="flex justify-around items-center h-16">
                    {navItems.slice(0, 2).map(item => (
                        <NavItem key={item.page} {...item} currentPage={currentPage} setCurrentPage={setCurrentPage} />
                    ))}
                    <div className="w-16 h-16" /> {/* Spacer for FAB */}
                    {navItems.slice(2, 4).map(item => (
                        <NavItem key={item.page} {...item} currentPage={currentPage} setCurrentPage={setCurrentPage} />
                    ))}
                </div>

                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                    <button
                        onClick={() => setCurrentPage(portfolioItem.page)}
                        className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 dark:from-amber-400 dark:to-orange-500 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform duration-300 focus:outline-none ring-4 ring-white dark:ring-slate-800"
                        aria-label={portfolioItem.label}
                        aria-current={isPortfolioActive ? 'page' : undefined}
                    >
                        <div className={`w-14 h-14 p-0.5 rounded-full transition-colors duration-300 ${isPortfolioActive ? 'bg-white/50' : 'bg-transparent'}`}>
                            {React.cloneElement(portfolioItem.icon, {
                                className: "w-full h-full rounded-full object-cover"
                            })}
                        </div>
                    </button>
                    <span className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs transition-colors duration-300 whitespace-nowrap ${isPortfolioActive ? 'text-indigo-600 dark:text-amber-400 font-semibold' : 'text-slate-600 dark:text-slate-300'}`}>
                        {portfolioItem.label}
                    </span>
                </div>
            </nav>
        </div>
    );
};


const App: React.FC = () => {
  const [theme, toggleTheme] = useTheme();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // --- Dynamic Content State ---
  const [projects, setProjects] = useState<Project[]>([]);
  const [musicWorks, setMusicWorks] = useState<MusicWork[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([]);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(INITIAL_SITE_CONFIG);
  const [messages, setMessages] = useState<Message[]>([]);
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [learningVideos, setLearningVideos] = useState<LearningVideo[]>([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
        const [
            projectsRes,
            musicWorksRes,
            articlesRes,
            timelineEventsRes,
            siteConfigRes,
            messagesRes,
            ebooksRes,
            learningVideosRes,
        ] = await Promise.all([
            supabase.from('projects').select('*').order('id'),
            supabase.from('music_works').select('*').order('id'),
            supabase.from('articles').select('*').order('id', { ascending: false }),
            supabase.from('timeline_events').select('*').order('year'),
            supabase.from('site_config').select('*').limit(1).single(),
            supabase.from('messages').select('*').order('created_at', { ascending: false }),
            supabase.from('ebooks').select('*').order('id'),
            supabase.from('learning_videos').select('*').order('id'),
        ]);

        if (projectsRes.data) setProjects(projectsRes.data as Project[]);
        if (musicWorksRes.data) setMusicWorks(musicWorksRes.data as MusicWork[]);
        if (articlesRes.data) setArticles(articlesRes.data as Article[]);
        if (timelineEventsRes.data) setTimelineEvents(timelineEventsRes.data as TimelineEvent[]);
        if (messagesRes.data) setMessages(messagesRes.data as Message[]);
        if (ebooksRes.data) setEbooks(ebooksRes.data as Ebook[]);
        if (learningVideosRes.data) setLearningVideos(learningVideosRes.data as LearningVideo[]);

        if (siteConfigRes.data) {
            const config = siteConfigRes.data;
            setSiteConfig({
                 logoUrl: config.logo_url,
                 googleMapsEmbedUrl: config.google_maps_embed_url,
                 socials: {
                    email: config.email,
                    whatsapp: config.whatsapp,
                    instagram: config.instagram,
                    facebook: config.facebook,
                    youtube: config.youtube,
                    threads: config.threads,
                    x: config.x,
                    tiktok: config.tiktok,
                    telegram: config.telegram,
                    linkedin: config.linkedin,
                    github: config.github,
                 }
            });
        }
    } catch (error) {
        console.error("Error fetching data:", error);
    } finally {
        setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();

    const checkSession = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        setIsAuthenticated(!!session);
    };
    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setIsAuthenticated(!!session);
         if (_event === 'SIGNED_OUT') {
            setCurrentPage('home');
        }
    });

    return () => {
        subscription.unsubscribe();
    };
  }, [fetchData]);

  const handleLoginSuccess = useCallback(() => {
    setIsAuthenticated(true);
    setCurrentPage('admin');
    fetchData(); // Refetch messages after login
  }, [fetchData]);

  const handleLogout = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
        setIsAuthenticated(false);
        setCurrentPage('home');
    } else {
        console.error("Logout error:", error);
    }
  }, []);

  // FIX: Replace JSX.Element with React.ReactElement to avoid global JSX namespace issues.
  const renderPage = useCallback((): React.ReactElement => {
    if (loading && currentPage !== 'login' && currentPage !== 'admin') {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage projects={projects} articles={articles} siteConfig={siteConfig} setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutPage timelineEvents={timelineEvents} skills={SKILLS} />;
      case 'portfolio':
        return <PortfolioPage projects={projects} musicWorks={musicWorks} setCurrentPage={setCurrentPage} />;
      case 'teaching':
        return <TeachingPage articles={articles} ebooks={ebooks} learningVideos={learningVideos} />;
      case 'contact':
        return <ContactPage siteConfig={siteConfig} onNewMessage={fetchData} />;
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case 'admin':
        if (isAuthenticated) {
          return (
            <AdminDashboardPage
              projects={projects}
              musicWorks={musicWorks}
              articles={articles}
              timelineEvents={timelineEvents}
              siteConfig={siteConfig}
              messages={messages}
              ebooks={ebooks}
              learningVideos={learningVideos}
              onDataChange={fetchData}
              onLogout={handleLogout}
            />
          );
        }
        // Redirect to login if not authenticated
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      default:
        return <HomePage projects={projects} articles={articles} siteConfig={siteConfig} setCurrentPage={setCurrentPage} />;
    }
  }, [currentPage, isAuthenticated, projects, articles, musicWorks, timelineEvents, siteConfig, messages, ebooks, learningVideos, handleLoginSuccess, handleLogout, fetchData, loading]);
  
  const showPublicLayout = !['login', 'admin'].includes(currentPage);

  return (
    <div className={`min-h-screen font-sans text-slate-800 dark:text-slate-200 transition-colors duration-300 ${theme}`}>
      {showPublicLayout && <Header currentPage={currentPage} setCurrentPage={setCurrentPage} theme={theme} toggleTheme={toggleTheme} />}
      <main className={showPublicLayout ? "pt-20 pb-40 md:pb-0" : ""}>
        {renderPage()}
      </main>
      {showPublicLayout && <Footer setCurrentPage={setCurrentPage} siteConfig={siteConfig} />}
      {showPublicLayout && <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} siteConfig={siteConfig} />}
    </div>
  );
};

export default App;
