import { h, render } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import htm from 'htm';

const html = htm.bind(h);

// Pages
import LandingPage from './pages/LandingPage.js';
import Dashboard from './pages/Dashboard.js';
import Auth from './pages/Auth.js';
// ... import others if needed, but I'll focus on these for now to get it running

// Components
import Sidebar from './components/Sidebar.js';
import Navbar from './components/Navbar.js';

// Import all to avoid blank pages
import AutomationBuilder from './pages/AutomationBuilder.js';
import Analytics from './pages/Analytics.js';
import SignalFeed from './pages/SignalFeed.js';
import RiskEngine from './pages/RiskEngine.js';
import AuditLogs from './pages/AuditLogs.js';
import Settings from './pages/Settings.js';
import CoreHoldings from './pages/CoreHoldings.js';

const App = () => {
    const [page, setPage] = useState('landing');
    const [user, setUser] = useState(null);

    const navigate = (p) => {
        window.scrollTo(0, 0);
        setPage(p);
        window.history.pushState({}, '', `#${p}`);
    };

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.replace('#', '') || 'landing';
            setPage(hash);
        };
        window.addEventListener('hashchange', handleHashChange);
        handleHashChange();
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    useEffect(() => {
        if (window.lucide) window.lucide.createIcons();
    }, [page]);

    const renderPage = () => {
        const components = {
            landing: LandingPage,
            dashboard: Dashboard,
            automation: AutomationBuilder,
            analytics: Analytics,
            auth: Auth,
            signals: SignalFeed,
            risk: RiskEngine,
            logs: AuditLogs,
            settings: Settings,
            holdings: CoreHoldings
        };
        const Component = components[page] || LandingPage;
        return html`
            <div key=${page} class="animate-in fade-in slide-in-from-bottom-2 duration-700">
                <${Component} navigate=${navigate} onAuth=${setUser} user=${user} />
            </div>
        `;
    };

    const isAppLayout = page !== 'landing' && page !== 'auth';

    return html`
        <div class="min-h-screen">
            ${isAppLayout && html`<${Sidebar} currentPage=${page} navigate=${navigate} user=${user} />`}
            <main class="${isAppLayout ? 'pl-72' : ''}">
                ${isAppLayout && html`<${Navbar} currentPage=${page} navigate=${navigate} />`}
                <div class="${isAppLayout ? 'p-10 pt-32' : ''}">
                    ${renderPage()}
                </div>
            </main>
        </div>
    `;
};

render(html`<${App} />`, document.getElementById('app'));
