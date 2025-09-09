export interface GeneratedImage {
    base64: string;
    prompt: string;
}

export interface PostContent {
    title: string;
    article: string;
    images: GeneratedImage[];
    seoKeywords: string[];
}

export interface SeoAnalysisResult {
    link: string;
    palavraChavePrincipal: string;
    palavrasChaveExtraidas: string[];
    top10Keywords: string[];
    insight: string;
    error?: string;
}

export interface EbookContent {
    title: string;
    subtitle: string;
    tableOfContents: string[];
    introduction: string;
    chapters: { title: string; content: string }[];
    conclusion: string;
    callToAction: string;
}

export interface BlogWriterProSuggestions {
    searchIntent: string;
    longTailKeywords: string[];
    titles: string[];
    metaDescription: string;
    outline: { title: string; subheadings: string[] }[];
    seoFaq: { question: string; answer: string }[];
    targetAudience: string[];
    contentAngles: { angle: string; hook: string }[];
    ctaSuggestions: string[];
    imagePromptSuggestions: string[];
}

export interface AgentUsageHistory {
    id: number;
    agentName: string;
    agentHref: string;
    date: string;
    summary: string;
    icon: React.ReactElement;
    iconBg: string;
}

export interface ScheduledPost {
    id: number;
    subject: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:MM
}

export interface Idea {
    id: number;
    title: string;
    notes: string;
    status: 'Nova Ideia' | 'Em Progresso' | 'Concluído';
}

export type UserPlan = 'Gratuito' | 'Pro' | 'Premium';

export interface TeamMember {
    id: number;
    name: string;
    email: string;
    role: 'Escritor' | 'Editor' | 'Especialista em SEO';
}

export interface AssignedArticle {
    id: number;
    title: string;
    assignedToId: number; // TeamMember ID
    deadline: string; // YYYY-MM-DD
    status: 'Rascunho' | 'Revisão' | 'Aprovado';
}

export interface Site {
    id: number;
    name: string;
    url: string;
}
