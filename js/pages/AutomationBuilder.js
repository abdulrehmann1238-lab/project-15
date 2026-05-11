import { h } from 'preact';
import htm from 'htm';
const html = htm.bind(h);

export default function AutomationBuilder() {
    return html`
        <div class="h-[calc(100vh-140px)] flex flex-col bg-brand-ivory rounded-[2.5rem] border border-brand-border overflow-hidden relative">
            <div class="h-16 bg-white border-b border-brand-border flex items-center justify-between px-8 z-10">
                <h2 class="text-sm font-bold text-brand-slate uppercase tracking-widest">Workflow Builder</h2>
            </div>
            <div class="flex-grow relative bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] flex items-center justify-center">
                <div class="flex items-center gap-12">
                    <div class="p-6 bg-white rounded-2xl border-2 border-brand-primary shadow-lg w-48 text-center text-sm font-semibold">Discord Hook</div>
                    <div class="w-12 h-0.5 bg-brand-primary"></div>
                    <div class="p-6 bg-white rounded-2xl border-2 border-brand-slate shadow-lg w-48 text-center text-sm font-semibold">Tradier Buy</div>
                </div>
            </div>
        </div>
    `;
}
