import { h } from 'preact';
import htm from 'htm';
const html = htm.bind(h);

export default function Settings() {
    return html`
        <div class="p-12 space-y-8 animate-in fade-in duration-700">
            <h2 class="text-3xl font-display font-medium text-brand-slate">Configuration</h2>
            <div class="bg-white rounded-[2.5rem] border border-brand-border p-10 shadow-sm">
                <label class="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">Tradier Token</label>
                <input type="password" value="••••••••••••••••" class="w-full mt-2 p-4 bg-brand-ivory border rounded-2xl text-sm" />
            </div>
        </div>
    `;
}
