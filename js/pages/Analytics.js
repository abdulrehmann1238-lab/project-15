import { h } from 'preact';
import htm from 'htm';
const html = htm.bind(h);

export default function Analytics() {
    return html`
        <div class="space-y-8 animate-in fade-in duration-700">
            <h2 class="text-3xl font-display font-medium text-brand-slate">Trade Intelligence</h2>
            <div class="bg-white rounded-[2.5rem] border border-brand-border p-10 shadow-sm">
                <h3 class="text-xl font-semibold mb-10">Efficiency Index</h3>
                <div class="h-64 flex items-end gap-2">
                    ${Array.from({ length: 12 }).map((_, i) => html`
                        <div key=${i} class="flex-grow bg-brand-primary/20 rounded-t-lg transition-all" style="height: ${Math.random() * 80 + 20}%"></div>
                    `)}
                </div>
            </div>
        </div>
    `;
}
