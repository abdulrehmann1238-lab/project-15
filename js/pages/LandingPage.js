import { h } from 'preact';
import { useEffect } from 'preact/hooks';
import htm from 'htm';
const html = htm.bind(h);

export default function LandingPage({ navigate }) {
    useEffect(() => {
        if (window.gsap) {
            gsap.from('.hero-title', { opacity: 0, y: 50, duration: 1.2, ease: 'power4.out', delay: 0.2 });
            gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 1, ease: 'power3.out', delay: 0.6 });
            gsap.from('.hero-cta', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out', delay: 1 });
            
            gsap.from('.feature-card', {
                scrollTrigger: {
                    trigger: '.feature-grid',
                    start: 'top 80%'
                },
                opacity: 0,
                y: 40,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out'
            });
        }
    }, []);

    return html`
        <div class="relative min-h-screen bg-brand-ivory overflow-hidden selection:bg-brand-primary selection:text-white">
            <!-- Navigation -->
            <nav class="fixed top-0 w-full h-24 flex items-center justify-between px-16 z-50 glass border-b border-brand-border">
                <div class="flex items-center gap-4">
                    <div class="flex gap-1.5">
                        <div class="w-2 h-8 bg-brand-primary rounded-full"></div>
                        <div class="w-2 h-10 bg-brand-primary rounded-full"></div>
                    </div>
                    <span class="text-2xl font-display font-medium tracking-tight text-brand-slate">TRADIER FLOW</span>
                </div>
                <div class="flex items-center gap-12">
                    <div class="hidden md:flex gap-10">
                        <a href="#" class="text-xs font-bold uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-colors">Infrastructure</a>
                        <a href="#" class="text-xs font-bold uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-colors">Security</a>
                        <a href="#" class="text-xs font-bold uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-colors">Integration</a>
                    </div>
                    <button onClick=${() => navigate('auth')} class="px-8 py-3 bg-brand-slate text-white rounded-2xl text-xs font-bold uppercase tracking-[0.2em] shadow-xl shadow-brand-slate/20 hover:scale-105 active:scale-95 transition-all">
                        Launch Terminal
                    </button>
                </div>
            </nav>

            <!-- Hero Section -->
            <section class="relative pt-60 pb-40 px-12 text-center">
                <!-- Abstract Background Blobs -->
                <div class="absolute top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-primary/5 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>

                <div class="max-w-5xl mx-auto">
                    <div class="inline-flex items-center gap-3 px-6 py-2 bg-white border border-brand-border rounded-full mb-10 shadow-sm hero-subtitle">
                        <span class="w-2 h-2 bg-brand-success rounded-full animate-pulse"></span>
                        <span class="text-[10px] font-bold text-brand-slate uppercase tracking-[0.3em]">Institutional Grade Execution v4.0</span>
                    </div>
                    
                    <h1 class="text-8xl font-display font-medium text-brand-slate leading-[1] mb-10 hero-title tracking-tight">
                        Automate Signals <br/> with <span class="text-brand-primary">Military Precision.</span>
                    </h1>
                    
                    <p class="text-xl text-brand-secondary max-w-2xl mx-auto mb-16 leading-relaxed hero-subtitle font-medium opacity-80">
                        The definitive command center for professional signal groups. 
                        Connect your Alpha sources directly to institutional-tier execution engines.
                    </p>
                    
                    <div class="flex items-center justify-center gap-8 hero-cta">
                        <button onClick=${() => navigate('auth')} class="px-12 py-6 bg-brand-primary text-white rounded-[2rem] text-base font-bold shadow-2xl shadow-brand-primary/40 hover:scale-105 active:scale-95 transition-all">
                            Initialize Command Center
                        </button>
                        <button class="px-12 py-6 bg-white border border-brand-border text-brand-slate rounded-[2rem] text-base font-bold hover:bg-brand-ivory transition-all">
                            Explore Infrastructure
                        </button>
                    </div>
                </div>

                <!-- Showcase Mockup -->
                <div class="mt-32 max-w-7xl mx-auto relative hero-cta">
                    <div class="p-6 bg-white rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-brand-border overflow-hidden">
                        <div class="bg-brand-slate rounded-[3rem] h-[700px] relative overflow-hidden flex items-center justify-center group border border-white/5">
                            <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-primary/15 via-transparent to-transparent opacity-50"></div>
                            
                            <div class="absolute inset-0 flex items-center justify-center">
                                <div class="w-[85%] h-[80%] border border-white/10 rounded-[3rem] bg-white/5 backdrop-blur-3xl p-12 flex flex-col gap-10 shadow-2xl">
                                    <div class="flex justify-between items-center">
                                        <div class="flex gap-3">
                                            <div class="w-3 h-3 rounded-full bg-brand-danger/40"></div>
                                            <div class="w-3 h-3 rounded-full bg-brand-warning/40"></div>
                                            <div class="w-3 h-3 rounded-full bg-brand-success/40"></div>
                                        </div>
                                        <div class="h-4 w-40 bg-white/10 rounded-full"></div>
                                    </div>
                                    
                                    <div class="flex-grow grid grid-cols-12 gap-8">
                                        <div class="col-span-4 bg-white/5 rounded-[2rem] border border-white/5"></div>
                                        <div class="col-span-8 bg-white/5 rounded-[2rem] border border-white/5 relative overflow-hidden">
                                            <div class="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-brand-primary/20 to-transparent"></div>
                                        </div>
                                    </div>
                                    
                                    <div class="h-32 bg-brand-primary/10 rounded-[2rem] border border-brand-primary/20 flex items-center px-10 gap-6">
                                        <div class="w-12 h-12 rounded-xl bg-brand-primary/30 animate-pulse"></div>
                                        <div class="flex-grow space-y-3">
                                            <div class="h-3 w-1/3 bg-white/20 rounded-full"></div>
                                            <div class="h-2 w-1/4 bg-white/10 rounded-full"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Feature Grid -->
            <section class="py-40 px-12 bg-white relative overflow-hidden">
                <div class="max-w-7xl mx-auto feature-grid">
                    <div class="text-center mb-24">
                        <h2 class="text-5xl font-display font-medium text-brand-slate mb-6 tracking-tight">Institutional Foundation.</h2>
                        <p class="text-brand-secondary text-lg font-medium opacity-70">Engineered for sub-millisecond execution and total capital protection.</p>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
                        ${[
                            { title: 'Signal Intelligence', desc: 'Automated parsing of Discord, Telegram, and raw webhooks via custom institutional logic gates.', icon: 'zap' },
                            { title: 'Risk Guardrails', desc: 'Pre-trade sanity checks, max drawdown limits, and real-time position sizing protocols.', icon: 'shield-check' },
                            { title: 'Infrastructure API', desc: 'High-frequency connectivity directly to Tradier Apex for maximum fill speed and liquidity.', icon: 'layers' }
                        ].map(f => html`
                            <div class="feature-card p-12 bg-brand-ivory rounded-[3rem] border border-brand-border hover:border-brand-primary hover:shadow-2xl hover:scale-[1.02] transition-all duration-700 group cursor-default">
                                <div class="w-16 h-16 rounded-[1.5rem] bg-white flex items-center justify-center text-brand-primary mb-10 shadow-sm group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                                    <i data-lucide=${f.icon} class="w-8 h-8"></i>
                                </div>
                                <h3 class="text-2xl font-display font-medium text-brand-slate mb-6">${f.title}</h3>
                                <p class="text-brand-secondary leading-relaxed font-medium opacity-80">${f.desc}</p>
                            </div>
                        `)}
                    </div>
                </div>
            </section>

            <!-- Trusted By Footer -->
            <section class="py-20 px-12 bg-brand-ivory border-t border-brand-border">
                <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 opacity-30 grayscale">
                    <span class="text-sm font-bold tracking-[0.4em] text-brand-slate">TRADIER</span>
                    <span class="text-sm font-bold tracking-[0.4em] text-brand-slate">BLOOMBERG</span>
                    <span class="text-sm font-bold tracking-[0.4em] text-brand-slate">MORGAN STANLEY</span>
                    <span class="text-sm font-bold tracking-[0.4em] text-brand-slate">GOLDMAN SACHS</span>
                </div>
            </section>
        </div>
    `;
}
