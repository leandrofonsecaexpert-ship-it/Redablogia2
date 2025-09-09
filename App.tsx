
import React, { useState, useCallback, useEffect, createContext, useMemo } from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import MainLayout from './layouts/MainLayout';
import CreatePostPage from './pages/CreatePostPage';
import DeveloperPage from './pages/DeveloperPage';
import DashboardPage from './pages/DashboardPage';
import AppStorePage from './pages/AppStorePage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import HelpPage from './pages/HelpPage';
import AgentStorePage from './pages/AgentStorePage';
import SeoEspiaoPage from './pages/agents/SeoEspiaoPage';
import SeoEspiaoSrgPage from './pages/agents/SeoEspiaoSrgPage';
import BuscaAlvoPage from './pages/agents/GeradorCaudaLongaPage';
import CriarEbookPage from './pages/agents/CriarEbookPage';
import CriarImagensPage from './pages/agents/CriarImagensPage';
import CalendarPage from './pages/CalendarPage';
import IdeaLibraryPage from './pages/IdeaLibraryPage';
import TeamPage from './pages/TeamPage';
import MyPagesPage from './pages/MyPagesPage';
import { ScheduledPost, Idea, TeamMember, AssignedArticle, UserPlan, Site } from './types';

export const ThemeContext = createContext<{
    theme: 'light' | 'dark';
    setTheme: React.Dispatch<React.SetStateAction<'light' | 'dark'>>;
} | null>(null);

export const CalendarContext = createContext<{
    scheduledPosts: ScheduledPost[];
    addScheduledPost: (post: Omit<ScheduledPost, 'id'>) => void;
    deleteScheduledPost: (id: number) => void;
    updateScheduledPostDate: (id: number, newDate: string) => void;
} | null>(null);

export const IdeaContext = createContext<{
    ideas: Idea[];
    addIdea: (idea: Omit<Idea, 'id'>) => void;
    updateIdea: (idea: Idea) => void;
    deleteIdea: (id: number) => void;
} | null>(null);

export const TeamContext = createContext<{
    teamMembers: TeamMember[];
    addTeamMember: (member: Omit<TeamMember, 'id'>) => void;
    updateTeamMember: (member: TeamMember) => void;
    deleteTeamMember: (id: number) => void;
    assignedArticles: AssignedArticle[];
    addAssignedArticle: (article: Omit<AssignedArticle, 'id'>) => void;
    updateAssignedArticle: (article: AssignedArticle) => void;
    deleteAssignedArticle: (id: number) => void;
} | null>(null);

export const PlanContext = createContext<{
    userPlan: UserPlan;
    setUserPlan: React.Dispatch<React.SetStateAction<UserPlan>>;
} | null>(null);

export const AuthContext = createContext<{
    isLoggedIn: boolean;
    login: () => void;
    logout: () => void;
} | null>(null);

export const SitesContext = createContext<{
    sites: Site[];
    addSite: (site: Omit<Site, 'id'>) => void;
    updateSite: (site: Site) => void;
    deleteSite: (id: number) => void;
} | null>(null);


const App: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return localStorage.getItem('isLoggedIn') === 'true';
    });
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark' || savedTheme === 'light') {
            return savedTheme;
        }
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    });
    
    const [userPlan, setUserPlan] = useState<UserPlan>(() => {
        try {
            const savedPlan = localStorage.getItem('userPlan') as UserPlan;
            // Default to Pro for existing users, can be changed in settings
            return savedPlan || 'Pro'; 
        } catch (error) {
            console.error("Não foi possível carregar o plano do usuário do armazenamento local", error);
            return 'Pro';
        }
    });

    const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>(() => {
        try {
            const savedPosts = localStorage.getItem('scheduledPosts');
            return savedPosts ? JSON.parse(savedPosts) : [];
        } catch (error) {
            console.error("Não foi possível carregar os posts agendados do armazenamento local", error);
            return [];
        }
    });

    const [ideas, setIdeas] = useState<Idea[]>(() => {
        try {
            const savedIdeas = localStorage.getItem('ideas');
            return savedIdeas ? JSON.parse(savedIdeas) : [];
        } catch (error) {
            console.error("Não foi possível carregar as ideias do armazenamento local", error);
            return [];
        }
    });

    const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
        try {
            const saved = localStorage.getItem('teamMembers');
            return saved ? JSON.parse(saved) : [
                { id: 1, name: 'Ana Silva', email: 'ana.silva@example.com', role: 'Escritor' },
                { id: 2, name: 'Bruno Costa', email: 'bruno.costa@example.com', role: 'Editor' },
                { id: 3, name: 'Carla Dias', email: 'carla.dias@example.com', role: 'Especialista em SEO' },
            ];
        } catch (error) {
            console.error("Não foi possível carregar os membros da equipe do armazenamento local", error);
            return [];
        }
    });
    
    const [assignedArticles, setAssignedArticles] = useState<AssignedArticle[]>(() => {
        try {
            const saved = localStorage.getItem('assignedArticles');
             return saved ? JSON.parse(saved) : [
                { id: 1, title: 'Guia Completo de SEO para 2025', assignedToId: 3, deadline: '2025-08-15', status: 'Revisão' },
                { id: 2, title: 'Como Usar IA para Criar Conteúdo', assignedToId: 1, deadline: '2025-08-10', status: 'Rascunho' },
                { id: 3, title: 'As 10 Melhores Ferramentas de Marketing', assignedToId: 1, deadline: '2025-08-20', status: 'Rascunho' },
                { id: 4, title: 'Análise de Concorrentes no Redablog', assignedToId: 2, deadline: '2025-07-30', status: 'Aprovado' },
            ];
        } catch (error) {
             console.error("Não foi possível carregar os artigos atribuídos do armazenamento local", error);
             return [];
        }
    });

    const [sites, setSites] = useState<Site[]>(() => {
        try {
            const savedSites = localStorage.getItem('userSites');
            return savedSites ? JSON.parse(savedSites) : [
                { id: 1, name: 'Blog Exemplo', url: 'https://exemplo.com/blog' }
            ];
        } catch (error) {
            console.error("Não foi possível carregar os sites do armazenamento local", error);
            return [];
        }
    });


    const addScheduledPost = useCallback((post: Omit<ScheduledPost, 'id'>) => {
        setScheduledPosts(prev => {
            const newPost = { ...post, id: Date.now() };
            const sorted = [...prev, newPost].sort((a, b) => {
                const dateA = new Date(`${a.date}T${a.time}`);
                const dateB = new Date(`${b.date}T${b.time}`);
                return dateA.getTime() - dateB.getTime();
            });
            return sorted;
        });
    }, []);

    const deleteScheduledPost = useCallback((id: number) => {
        setScheduledPosts(prev => prev.filter(post => post.id !== id));
    }, []);

    const updateScheduledPostDate = useCallback((id: number, newDate: string) => {
        setScheduledPosts(prev => {
             const updated = prev.map(post => post.id === id ? { ...post, date: newDate } : post);
             updated.sort((a, b) => {
                const dateA = new Date(`${a.date}T${a.time}`);
                const dateB = new Date(`${b.date}T${b.time}`);
                return dateA.getTime() - dateB.getTime();
            });
            return updated;
        });
    }, []);

    const addIdea = useCallback((idea: Omit<Idea, 'id'>) => {
        setIdeas(prev => [{ ...idea, id: Date.now() }, ...prev]);
    }, []);

    const updateIdea = useCallback((updatedIdea: Idea) => {
        setIdeas(prev => prev.map(idea => (idea.id === updatedIdea.id ? updatedIdea : idea)));
    }, []);

    const deleteIdea = useCallback((id: number) => {
        setIdeas(prev => prev.filter(idea => idea.id !== id));
    }, []);

    const addTeamMember = useCallback((member: Omit<TeamMember, 'id'>) => {
        setTeamMembers(prev => [...prev, { ...member, id: Date.now() }]);
    }, []);

    const updateTeamMember = useCallback((updatedMember: TeamMember) => {
        setTeamMembers(prev => prev.map(member => (member.id === updatedMember.id ? updatedMember : member)));
    }, []);

    const deleteTeamMember = useCallback((id: number) => {
        setTeamMembers(prev => prev.filter(member => member.id !== id));
    }, []);

    const addAssignedArticle = useCallback((article: Omit<AssignedArticle, 'id'>) => {
        setAssignedArticles(prev => [{ ...article, id: Date.now() }, ...prev]);
    }, []);

    const updateAssignedArticle = useCallback((updatedArticle: AssignedArticle) => {
        setAssignedArticles(prev => prev.map(article => (article.id === updatedArticle.id ? updatedArticle : article)));
    }, []);

    const deleteAssignedArticle = useCallback((id: number) => {
        setAssignedArticles(prev => prev.filter(article => article.id !== id));
    }, []);

    const addSite = useCallback((site: Omit<Site, 'id'>) => {
        setSites(prev => [...prev, { ...site, id: Date.now() }]);
    }, []);

    const updateSite = useCallback((updatedSite: Site) => {
        setSites(prev => prev.map(site => (site.id === updatedSite.id ? updatedSite : site)));
    }, []);

    const deleteSite = useCallback((id: number) => {
        setSites(prev => prev.filter(site => site.id !== id));
    }, []);


    useEffect(() => {
        localStorage.setItem('isLoggedIn', String(isLoggedIn));
    }, [isLoggedIn]);

    // Este efeito garante que a preferência de tema do usuário seja aplicada ao documento
    // e salva no localStorage para persistência entre as sessões.
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        try {
            localStorage.setItem('userPlan', userPlan);
        } catch (error) {
            console.error("Não foi possível salvar o plano do usuário no armazenamento local", error);
        }
    }, [userPlan]);

    useEffect(() => {
        try {
            localStorage.setItem('scheduledPosts', JSON.stringify(scheduledPosts));
        } catch (error) {
            console.error("Não foi possível salvar os posts agendados no armazenamento local", error);
        }
    }, [scheduledPosts]);

    useEffect(() => {
        try {
            localStorage.setItem('ideas', JSON.stringify(ideas));
        } catch (error) {
            console.error("Não foi possível salvar as ideias no armazenamento local", error);
        }
    }, [ideas]);
    
    useEffect(() => {
        try {
            localStorage.setItem('teamMembers', JSON.stringify(teamMembers));
        } catch (error) {
            console.error("Não foi possível salvar os membros da equipe no armazenamento local", error);
        }
    }, [teamMembers]);

    useEffect(() => {
        try {
            localStorage.setItem('assignedArticles', JSON.stringify(assignedArticles));
        } catch (error) {
            console.error("Não foi possível salvar os artigos atribuídos no armazenamento local", error);
        }
    }, [assignedArticles]);

    useEffect(() => {
        try {
            localStorage.setItem('userSites', JSON.stringify(sites));
        } catch (error) {
            console.error("Não foi possível salvar os sites no armazenamento local", error);
        }
    }, [sites]);


    const handleLogin = useCallback(() => {
        setIsLoggedIn(true);
    }, []);

    const handleLogout = useCallback(() => {
        setIsLoggedIn(false);
    }, []);

    // Memoize context values to prevent unnecessary re-renders of consumers,
    // which could cause UI update issues.
    const themeContextValue = useMemo(() => ({ theme, setTheme }), [theme]);
    const calendarContextValue = useMemo(() => ({ scheduledPosts, addScheduledPost, deleteScheduledPost, updateScheduledPostDate }), [scheduledPosts]);
    const ideaContextValue = useMemo(() => ({ ideas, addIdea, updateIdea, deleteIdea }), [ideas]);
    const teamContextValue = useMemo(() => ({ teamMembers, addTeamMember, updateTeamMember, deleteTeamMember, assignedArticles, addAssignedArticle, updateAssignedArticle, deleteAssignedArticle }), [teamMembers, assignedArticles]);
    const planContextValue = useMemo(() => ({ userPlan, setUserPlan }), [userPlan]);
    const authContextValue = useMemo(() => ({ isLoggedIn, login: handleLogin, logout: handleLogout }), [isLoggedIn, handleLogin, handleLogout]);
    const sitesContextValue = useMemo(() => ({ sites, addSite, updateSite, deleteSite }), [sites]);


    return (
        <AuthContext.Provider value={authContextValue}>
            <ThemeContext.Provider value={themeContextValue}>
               <PlanContext.Provider value={planContextValue}>
                    <CalendarContext.Provider value={calendarContextValue}>
                        <IdeaContext.Provider value={ideaContextValue}>
                            <TeamContext.Provider value={teamContextValue}>
                                <SitesContext.Provider value={sitesContextValue}>
                                    <ReactRouterDOM.HashRouter>
                                        <div className="font-sans bg-gray-100 dark:bg-slate-900 min-h-screen">
                                            <ReactRouterDOM.Routes>
                                                <ReactRouterDOM.Route path="/auth" element={!isLoggedIn ? <AuthPage /> : <ReactRouterDOM.Navigate to="/" />} />
                                                <ReactRouterDOM.Route path="/" element={isLoggedIn ? <MainLayout /> : <ReactRouterDOM.Navigate to="/auth" />}>
                                                    <ReactRouterDOM.Route index element={<ReactRouterDOM.Navigate to="/create-post" />} />
                                                    <ReactRouterDOM.Route path="dashboard" element={<DashboardPage />} />
                                                    <ReactRouterDOM.Route path="my-pages" element={<MyPagesPage />} />
                                                    <ReactRouterDOM.Route path="create-post" element={<CreatePostPage />} />
                                                    <ReactRouterDOM.Route path="calendar" element={<CalendarPage />} />
                                                    <ReactRouterDOM.Route path="idea-library" element={<IdeaLibraryPage />} />
                                                    <ReactRouterDOM.Route path="team" element={<TeamPage />} />
                                                    <ReactRouterDOM.Route path="history" element={<HistoryPage />} />
                                                    <ReactRouterDOM.Route path="settings" element={<SettingsPage />} />
                                                    <ReactRouterDOM.Route path="help" element={<HelpPage />} />
                                                    <ReactRouterDOM.Route path="app-store" element={<AppStorePage />} />
                                                    <ReactRouterDOM.Route path="agent-store" element={<AgentStorePage />} />
                                                    <ReactRouterDOM.Route path="agents/seo-espiao" element={<SeoEspiaoPage />} />
                                                    <ReactRouterDOM.Route path="agents/seo-espiao-srg" element={<SeoEspiaoSrgPage />} />
                                                    <ReactRouterDOM.Route path="agents/busca-alvo" element={<BuscaAlvoPage />} />
                                                    <ReactRouterDOM.Route path="agents/criar-ebook" element={<CriarEbookPage />} />
                                                    <ReactRouterDOM.Route path="agents/criar-imagens" element={<CriarImagensPage />} />
                                                    <ReactRouterDOM.Route path="developer" element={<DeveloperPage />} />
                                                </ReactRouterDOM.Route>
                                                <ReactRouterDOM.Route path="*" element={<ReactRouterDOM.Navigate to={isLoggedIn ? "/" : "/auth"} />} />
                                            </ReactRouterDOM.Routes>
                                        </div>
                                    </ReactRouterDOM.HashRouter>
                                </SitesContext.Provider>
                            </TeamContext.Provider>
                        </IdeaContext.Provider>
                    </CalendarContext.Provider>
                </PlanContext.Provider>
            </ThemeContext.Provider>
        </AuthContext.Provider>
    );
};

export default App;
