import { h } from 'preact';
import htm from 'htm';
const html = htm.bind(h);

export default function CoreHoldings() {
    return html`
        <div class="p-12 space-y-8 animate-in fade-in duration-700">
            <h2 class="text-3xl font-display font-medium text-brand-slate">Core Holdings</h2>
            <div class="grid grid-cols-3 gap-8">
                ${['AAPL', 'MSFT', 'NVDA'].map(s => html`
                    <div key=${s} class="bg-white rounded-[2.5rem] border border-brand-border p-8 shadow-sm">
                        <div class="text-2xl font-bold text-brand-slate">${s}</div>
                    </div>
                `)}
            </div>
        </div>
    `;
}
