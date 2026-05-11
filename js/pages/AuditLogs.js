import { h } from 'preact';
import htm from 'htm';
const html = htm.bind(h);

export default function AuditLogs() {
    return html`
        <div class="p-12 space-y-8 animate-in fade-in duration-700">
            <h2 class="text-3xl font-display font-medium text-brand-slate">Audit Timeline</h2>
            <div class="bg-white rounded-[2.5rem] border border-brand-border p-8 shadow-sm space-y-6">
                ${[1,2,3].map(i => html`
                    <div key=${i} class="flex gap-6 pb-6 border-b border-brand-border last:border-0">
                        <div class="text-[10px] font-mono text-brand-secondary pt-1">10:42:15</div>
                        <div class="text-sm font-semibold text-brand-slate">Order Executed</div>
                    </div>
                `)}
            </div>
        </div>
    `;
}
