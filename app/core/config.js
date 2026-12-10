/**
 * AURA ULTRA PREMIUM - Configuration
 * Central config, constants, and default data
 */

export const CONFIG = {
    defaultWallpaper: 'radial-gradient(130% 120% at 8% 6%, #2b2b2b 0%, #171717 32%, #0b0b0b 64%, #030303 100%), radial-gradient(90% 60% at 82% 18%, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 70%)',
    maxTaskLength: 180,
    maxLinkNameLength: 40,
    focusDurationSec: 25 * 60,
    breakDurationSec: 5 * 60,
    storageVersion: 2,
    keys: {
        theme: 'aura_theme',
        customBg: 'aura_custom_bg',
        customLinks: 'aura_custom_links',
        linkCategories: 'aura_link_categories',
        tasks: 'aura_tasks',
        notes: 'aura_notes',
        pomoState: 'aura_pomo_state',
        searchEngine: 'aura_search_engine',
        searchHistory: 'aura_search_history',
        legacyBgIndex: 'aura_bg_index',
        settings: 'aura_settings'
    },
    defaultLinks: {
        'Development & Engineering': [
            { name: 'GitHub', url: 'https://github.com' },
            { name: 'Vercel', url: 'https://vercel.com' },
            { name: 'Netlify', url: 'https://netlify.com' },
            { name: 'Figma', url: 'https://figma.com' },
            { name: 'Firebase', url: 'https://firebase.google.com' },
            { name: 'Supabase', url: 'https://supabase.com' },
            { name: 'Render', url: 'https://render.com' },
            { name: 'Excalidraw', url: 'https://excalidraw.com' }
        ],
        'DSA & Competitive Programming': [
            { name: 'GeeksforGeeks', url: 'https://geeksforgeeks.org' },
            { name: 'LeetCode', url: 'https://leetcode.com' },
            { name: 'HackerRank', url: 'https://hackerrank.com' },
            { name: 'Codeforces', url: 'https://codeforces.com' },
            { name: 'Take U Forward', url: 'https://youtube.com/@takeUforward' },
            { name: 'NeetCode', url: 'https://neetcode.io' }
        ],
        'AI Tools & Intelligence': [
            { name: 'ChatGPT', url: 'https://chatgpt.com' },
            { name: 'Claude', url: 'https://claude.ai' },
            { name: 'Gemini', url: 'https://gemini.google.com' },
            { name: 'Perplexity', url: 'https://perplexity.ai' },
            { name: 'Google AI Studio', url: 'https://aistudio.google.com' },
            { name: 'NotebookLM', url: 'https://notebooklm.google.com' },
            { name: 'Grok', url: 'https://grok.x.ai' }
        ],
        'Workspace & Productivity': [
            { name: 'Gmail', url: 'https://mail.google.com' },
            { name: 'Google Drive', url: 'https://drive.google.com' },
            { name: 'Google Docs', url: 'https://docs.google.com' },
            { name: 'Google Sheets', url: 'https://sheets.google.com' },
            { name: 'Google Slides', url: 'https://slides.google.com' },
            { name: 'Google Calendar', url: 'https://calendar.google.com' },
            { name: 'Google Meet', url: 'https://meet.google.com' },
            { name: 'YouTube', url: 'https://youtube.com' }
        ],
        'Social & Networking': [
            { name: 'LinkedIn', url: 'https://linkedin.com' },
            { name: 'WhatsApp Web', url: 'https://web.whatsapp.com' },
            { name: 'X (Twitter)', url: 'https://x.com' },
            { name: 'Reddit', url: 'https://reddit.com' },
            { name: 'Instagram', url: 'https://instagram.com' },
            { name: 'Discord', url: 'https://discord.com/app' },
            { name: 'Telegram Web', url: 'https://web.telegram.org' },
            { name: 'Threads', url: 'https://threads.net' },
            { name: 'Quora', url: 'https://quora.com' },
            { name: 'Stack Overflow', url: 'https://stackoverflow.com' }
        ]
    }
};

export const SEARCH_ENGINES = {
    google: {
        label: 'Google',
        url: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`
    },
    duckduckgo: {
        label: 'DuckDuckGo',
        url: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}`
    },
    bing: {
        label: 'Bing',
        url: (q) => `https://www.bing.com/search?q=${encodeURIComponent(q)}`
    },
    brave: {
        label: 'Brave',
        url: (q) => `https://search.brave.com/search?q=${encodeURIComponent(q)}`
    },
    perplexity: {
        label: 'Perplexity',
        url: (q) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}`
    }
};

export const getSearchEngineValue = (value) => (
    typeof value === 'string' && value in SEARCH_ENGINES ? value : 'google'
);