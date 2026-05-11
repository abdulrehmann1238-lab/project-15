import { h } from 'preact';
import htm from 'htm';
const html = htm.bind(h);

export default function Navbar({ currentPage, navigate }) {
    return html`
        <header class="h-20 fixed top-0 right-0 left-72 glass border-b border-brand-border z-40 flex items-center justify-between px-8">
            <div class="flex items-center gap-4 text-sm font-medium">
                <span class="text-brand-secondary">System</span>
                <i data-lucide="chevron-right" class="w-4 h-4 text-brand-secondary opacity-30"></i>
                <span class="text-brand-slate capitalize">${currentPage}</span>
            </div>

            <div class="flex items-center gap-6">
                <button class="px-4 py-2 bg-brand-slate text-white rounded-xl text-xs font-bold">Terminal</button>
            </div>
        </header>
    `;
}
