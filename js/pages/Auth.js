import { h } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import htm from 'htm';
const html = htm.bind(h);

export default function Auth({ navigate, onAuth }) {
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('admin@tradierflow.com');
    const [password, setPassword] = useState('••••••••');

    const handleLogin = (e) => {
        if (e) e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            onAuth({ name: 'Institutional Admin', role: 'SuperUser' });
            navigate('dashboard');
        }, 1500);
    };

    return html`
        <div class="min-h-screen flex items-center justify-center p-6 bg-brand-ivory relative overflow-hidden">
            <!-- Background Decorative Elements -->
            <div class="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-[150px] animate-pulse-slow"></div>
            <div class="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[120px]"></div>

            <div class="w-full max-w-xl bg-white rounded-[3.5rem] border border-brand-border p-16 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-1000">
                <div class="flex flex-col items-center mb-12 text-center">
                    <div class="flex gap-1.5 mb-8">
                        <div class="w-2.5 h-10 bg-brand-primary rounded-full"></div>
                        <div class="w-2.5 h-14 bg-brand-primary rounded-full"></div>
                    </div>
                    <h1 class="text-4xl font-display font-medium text-brand-slate tracking-tight mb-2">Access Command Center</h1>
                    <p class="text-brand-secondary font-medium tracking-wide">Secure Institutional Gateway</p>
                </div>

                <!-- One-Tap Demo Access -->
                <button 
                    onClick=${() => handleLogin()}
                    class="w-full mb-10 py-5 bg-brand-ivory border border-brand-primary/30 rounded-3xl flex items-center justify-center gap-4 group hover:bg-brand-primary transition-all duration-500 shadow-sm"
                >
                    <div class="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center group-hover:bg-white group-hover:text-brand-primary transition-all duration-500">
                        <i data-lucide="zap" class="w-5 h-5"></i>
                    </div>
                    <div class="text-left">
                        <div class="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em] group-hover:text-white transition-colors">Quick Access</div>
                        <div class="text-base font-bold text-brand-slate group-hover:text-white transition-colors">One-Tap Demo Login</div>
                    </div>
                </button>

                <div class="relative flex items-center gap-6 mb-10">
                    <div class="h-[1px] flex-grow bg-brand-border"></div>
                    <span class="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em] opacity-40">OR SECURE AUTH</span>
                    <div class="h-[1px] flex-grow bg-brand-border"></div>
                </div>

                <form onSubmit=${handleLogin} class="space-y-8">
                    <div class="space-y-3">
                        <label class="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.2em] ml-2 opacity-60">Corporate ID</label>
                        <div class="relative">
                            <i data-lucide="mail" class="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-secondary opacity-40"></i>
                            <input 
                                type="email" 
                                required
                                value=${email}
                                onInput=${(e) => setEmail(e.target.value)}
                                class="w-full pl-16 pr-8 py-5 bg-brand-ivory border border-brand-border rounded-[1.5rem] text-sm focus:border-brand-primary outline-none transition-all font-medium" 
                                placeholder="name@organization.com" 
                            />
                        </div>
                    </div>

                    <div class="space-y-3">
                        <div class="flex justify-between items-center ml-2">
                            <label class="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.2em] opacity-60">Security Key</label>
                            <a href="#" class="text-[10px] font-bold text-brand-primary uppercase tracking-widest hover:underline">Reset Passphrase</a>
                        </div>
                        <div class="relative">
                            <i data-lucide="lock" class="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-secondary opacity-40"></i>
                            <input 
                                type="password" 
                                required
                                value=${password}
                                onInput=${(e) => setPassword(e.target.value)}
                                class="w-full pl-16 pr-8 py-5 bg-brand-ivory border border-brand-border rounded-[1.5rem] text-sm focus:border-brand-primary outline-none transition-all font-medium" 
                                placeholder="••••••••" 
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled=${isLoading}
                        class="w-full py-5 bg-brand-slate text-white rounded-3xl font-bold text-sm uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 shadow-2xl shadow-brand-slate/30 disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                        ${isLoading ? html`<i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i>` : 'Authorize Terminal Access'}
                    </button>
                </form>

                <div class="mt-12 pt-10 border-t border-brand-border text-center">
                    <p class="text-xs text-brand-secondary font-medium">
                        Need infrastructure support? 
                        <button class="ml-2 text-brand-primary font-bold hover:underline">Contact Integration Team</button>
                    </p>
                </div>
            </div>
        </div>
    `;
}
