import { h } from 'preact';
import htm from 'htm';
const html = htm.bind(h);

export default function Sidebar({ currentPage, navigate, user }) {
    const menuItems = [
        { id: 'dashboard', label: 'Mission Control', icon: 'layout-dashboard' },
        { id: 'automation', label: 'Workflows', icon: 'zap' },
        { id: 'analytics', label: 'Intelligence', icon: 'bar-chart-3' },
        { id: 'signals', label: 'Signal Feed', icon: 'hash', badge: 'Live' },
        { id: 'holdings', label: 'Core Holdings', icon: 'layers' },
        { id: 'risk', label: 'Risk Engine', icon: 'shield-check' },
        { id: 'logs', label: 'Audit Logs', icon: 'file-text' },
        { id: 'settings', label: 'Configuration', icon: 'settings' }
    ];

    return html`
        <aside class="w-72 h-screen fixed left-0 top-0 bg-white border-r border-brand-border flex flex-col z-50">
            <div class="h-24 flex items-center px-10 border-b border-brand-border">
                <div class="flex items-center gap-3">
                    <div class="flex gap-1">
                        <div class="w-1.5 h-6 bg-brand-primary rounded-full"></div>
                        <div class="w-1.5 h-8 bg-brand-primary rounded-full"></div>
                    </div>
                    <span class="text-xl font-display font-medium text-brand-slate tracking-tight">TRADIER FLOW</span>
                </div>
            </div>

            <nav class="flex-grow py-10 px-6 space-y-2 overflow-y-auto custom-scrollbar">
                ${menuItems.map(item => html`
                    <button 
                        key=${item.id}
                        onClick=${() => navigate(item.id)}
                        class="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group ${currentPage === item.id ? 'bg-brand-ivory text-brand-primary shadow-sm' : 'text-brand-secondary hover:bg-brand-ivory/50 hover:text-brand-slate'}"
                    >
                        <div class="flex items-center gap-4">
                            <div class="w-5 h-5 flex items-center justify-center">
                                <i data-lucide=${item.icon} class="w-5 h-5 ${currentPage === item.id ? 'text-brand-primary' : 'opacity-50 group-hover:opacity-100'}"></i>
                            </div>
                            <span class="text-sm font-semibold tracking-tight">${item.label}</span>
                        </div>
                        ${item.badge && html`
                            <span class="text-[8px] font-bold bg-brand-success/10 text-brand-success px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse">${item.badge}</span>
                        `}
                    </button>
                `)}
            </nav>

            <div class="p-6 border-t border-brand-border bg-brand-ivory/30">
                <div class="p-4 bg-white rounded-3xl border border-brand-border flex items-center gap-4 shadow-sm group hover:border-brand-primary transition-all cursor-pointer">
                    <div class="w-10 h-10 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-xs">AD</div>
                    <div class="flex-grow overflow-hidden">
                        <div class="text-xs font-bold text-brand-slate truncate">${user?.name || 'Institutional Admin'}</div>
                        <div class="text-[10px] text-brand-secondary font-medium truncate uppercase tracking-widest opacity-60">SuperUser</div>
                    </div>
                    <i data-lucide="more-vertical" class="w-4 h-4 text-brand-secondary"></i>
                </div>
            </div>
        </aside>
    `;
}
