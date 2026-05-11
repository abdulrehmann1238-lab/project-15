import { h } from 'preact';
import { useState } from 'preact/hooks';
import htm from 'htm';
const html = htm.bind(h);

export default function SignalFeed() {
    const [signals] = useState([
        { id: 1, source: 'Alpha Group', raw: 'BTO NVDA 900C 5/17 @ 12.50', parsed: 'NVDA Call Buy', confidence: '99%', time: '10:42:15' },
    ]);

    return html`
        <div class="space-y-8 animate-in fade-in duration-700">
            <div>
                <h2 class="text-3xl font-display font-medium text-brand-slate">Signal Feed</h2>
                <p class="text-brand-secondary">Real-time LLM parsing of institutional trade signals.</p>
            </div>
            <div class="space-y-6">
                ${signals.map(s => html`
                    <div key=${s.id} class="bg-white rounded-[2rem] border border-brand-border p-8 shadow-sm flex items-center gap-8">
                        <div class="flex-grow">
                            <div class="font-mono text-sm bg-brand-ivory p-4 rounded-xl border border-brand-border/50">${s.raw}</div>
                        </div>
                        <button class="px-6 py-3 bg-brand-slate text-white rounded-xl text-xs font-bold">EXECUTE</button>
                    </div>
                `)}
            </div>
        </div>
    `;
}
