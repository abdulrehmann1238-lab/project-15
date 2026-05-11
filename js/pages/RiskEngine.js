import { h } from 'preact';
import htm from 'htm';
const html = htm.bind(h);

export default function RiskEngine() {
    return html`
        <div class="space-y-8 animate-in fade-in duration-700">
            <div>
                <h2 class="text-3xl font-display font-medium text-brand-slate">Risk & Guardrails</h2>
                <p class="text-brand-secondary">Pre-execution validation engine.</p>
            </div>
            <div class="grid grid-cols-2 gap-8">
                <div class="bg-white rounded-[2.5rem] border border-brand-border p-10 shadow-sm">
                    <h3 class="text-xl font-semibold mb-8">Sanity Checks</h3>
                    <div class="space-y-6">
                        ${['Max Trade Size', 'Buy Zone Check', 'Core Protection', 'Daily Loss Limit'].map(l => html`
                            <div key=${l} class="flex justify-between items-center">
                                <span class="text-sm font-medium text-brand-slate">${l}</span>
                                <div class="w-10 h-5 bg-brand-primary rounded-full relative"><div class="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div></div>
                            </div>
                        `)}
                    </div>
                </div>
            </div>
        </div>
    `;
}
