import { h } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import htm from 'htm';
const html = htm.bind(h);

export default function Dashboard({ navigate, user }) {
    const [trades, setTrades] = useState([
        { id: 1, symbol: 'NVDA', type: 'BUY', qty: 10, price: '892.40', status: 'EXECUTED', time: '10:42:15', pnl: '+$1,240' },
        { id: 2, symbol: 'TSLA', type: 'SELL', qty: 50, price: '174.12', status: 'PENDING', time: '10:45:02', pnl: '-$420' },
        { id: 3, symbol: 'AMD', type: 'BUY', qty: 100, price: '162.33', status: 'VALIDATING', time: '10:48:21', pnl: '+$842' },
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            const symbols = ['AAPL', 'MSFT', 'META', 'GOOGL', 'AMZN'];
            const newTrade = {
                id: Date.now(),
                symbol: symbols[Math.floor(Math.random() * symbols.length)],
                type: Math.random() > 0.5 ? 'BUY' : 'SELL',
                qty: Math.floor(Math.random() * 100) + 10,
                price: (Math.random() * 500 + 100).toFixed(2),
                status: 'EXECUTED',
                time: new Date().toLocaleTimeString().split(' ')[0],
                pnl: Math.random() > 0.4 ? `+$${(Math.random() * 1000).toFixed(0)}` : `-$${(Math.random() * 500).toFixed(0)}`
            };
            setTrades(prev => [newTrade, ...prev.slice(0, 9)]);
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    return html`
        <div class="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <!-- Header Stats -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                ${[
                    { label: 'Total Equity', value: '$842,500.42', change: '+2.4%', icon: 'wallet' },
                    { label: 'Daily P&L', value: '+$4,210.15', change: '+1.2%', icon: 'trending-up' },
                    { label: 'Active Bots', value: '12', change: 'Stable', icon: 'zap' },
                    { label: 'System Latency', value: '14ms', change: 'Optimal', icon: 'timer' }
                ].map((stat, i) => html`
                    <div class="p-8 bg-white rounded-[2.5rem] border border-brand-border shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-500 cursor-default group">
                        <div class="flex justify-between items-start mb-6">
                            <div class="w-12 h-12 rounded-2xl bg-brand-ivory flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                                <i data-lucide=${stat.icon} class="w-6 h-6"></i>
                            </div>
                            <span class="text-[10px] font-bold ${stat.change.startsWith('+') ? 'text-brand-success bg-brand-success/10' : 'text-brand-secondary bg-brand-secondary/10'} px-3 py-1 rounded-full uppercase tracking-widest">${stat.change}</span>
                        </div>
                        <div class="text-[11px] font-bold text-brand-secondary uppercase tracking-[0.2em] mb-2 opacity-60">${stat.label}</div>
                        <div class="text-3xl font-display font-medium text-brand-slate tracking-tight">${stat.value}</div>
                    </div>
                `)}
            </div>

            <div class="grid grid-cols-12 gap-8">
                <!-- Portfolio Visualization -->
                <div class="col-span-12 lg:col-span-8 bg-white rounded-[3rem] border border-brand-border p-10 shadow-sm relative overflow-hidden group">
                    <div class="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                        <i data-lucide="bar-chart-3" class="w-48 h-48"></i>
                    </div>
                    
                    <div class="flex justify-between items-center mb-12 relative z-10">
                        <div>
                            <h3 class="text-2xl font-display font-medium text-brand-slate">Performance Matrix</h3>
                            <p class="text-brand-secondary text-sm">Real-time aggregate performance metrics across all sub-accounts.</p>
                        </div>
                        <div class="flex gap-2 bg-brand-ivory p-1.5 rounded-2xl">
                            ${['1H', '1D', '1W', '1M'].map(t => html`
                                <button class="px-5 py-2 text-[10px] font-bold rounded-xl transition-all ${t === '1D' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-secondary hover:text-brand-slate'}">${t}</button>
                            `)}
                        </div>
                    </div>

                    <div class="h-[350px] w-full flex items-end gap-3 pb-4 relative z-10">
                        ${Array.from({ length: 24 }).map((_, i) => html`
                            <div class="flex-grow bg-brand-primary/10 rounded-t-2xl hover:bg-brand-primary transition-all duration-700 group/bar relative cursor-pointer" style="height: ${Math.random() * 80 + 20}%">
                                <div class="absolute -top-12 left-1/2 -translate-x-1/2 bg-brand-slate text-white text-[10px] font-bold py-1.5 px-3 rounded-lg opacity-0 group-hover/bar:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-xl">
                                    $${(Math.random() * 1000).toFixed(0)}k
                                </div>
                            </div>
                        `)}
                    </div>
                </div>

                <!-- Active Guardrails -->
                <div class="col-span-12 lg:col-span-4 space-y-8">
                    <div class="bg-brand-slate rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
                        <div class="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-primary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                        
                        <div class="relative z-10">
                            <h3 class="text-xl font-display font-medium mb-8 flex justify-between items-center">
                                Infrastructure
                                <span class="flex h-2.5 w-2.5 relative">
                                    <span class="animate-ping absolute inset-0 rounded-full bg-brand-success opacity-75"></span>
                                    <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-success"></span>
                                </span>
                            </h3>
                            
                            <div class="space-y-6">
                                ${[
                                    { name: 'Tradier Stream', status: '12ms', color: 'text-brand-success' },
                                    { name: 'Signal Gateway', status: 'Operational', color: 'text-brand-success' },
                                    { name: 'Risk Protocol', status: 'Active', color: 'text-brand-accent' }
                                ].map(s => html`
                                    <div class="flex justify-between items-center p-5 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
                                        <div class="text-sm font-medium opacity-60">${s.name}</div>
                                        <div class="text-xs font-bold ${s.color} uppercase tracking-widest">${s.status}</div>
                                    </div>
                                `)}
                            </div>
                        </div>
                    </div>

                    <div class="bg-white rounded-[3rem] border border-brand-border p-10 shadow-sm">
                        <h3 class="text-lg font-semibold text-brand-slate mb-6">Quick Actions</h3>
                        <div class="grid grid-cols-2 gap-4">
                            <button class="p-6 bg-brand-ivory rounded-[2rem] hover:bg-brand-primary hover:text-white transition-all duration-500 flex flex-col items-center gap-3">
                                <i data-lucide="plus" class="w-5 h-5"></i>
                                <span class="text-[10px] font-bold uppercase tracking-widest">New Order</span>
                            </button>
                            <button class="p-6 bg-brand-danger/10 text-brand-danger rounded-[2rem] hover:bg-brand-danger hover:text-white transition-all duration-500 flex flex-col items-center gap-3">
                                <i data-lucide="shield-alert" class="w-5 h-5"></i>
                                <span class="text-[10px] font-bold uppercase tracking-widest">Panic Stop</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Execution Log Table -->
            <div class="bg-white rounded-[3rem] border border-brand-border p-10 shadow-sm">
                <div class="flex justify-between items-center mb-10">
                    <div>
                        <h3 class="text-2xl font-display font-medium text-brand-slate">Trade Execution Log</h3>
                        <p class="text-brand-secondary text-sm">Comprehensive audit trail of all automated trading activity.</p>
                    </div>
                    <button class="px-8 py-3 bg-brand-ivory text-brand-slate border border-brand-border rounded-2xl text-xs font-bold hover:bg-white transition-all">Download CSV</button>
                </div>
                
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                        <thead class="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.2em] border-b border-brand-border">
                            <tr>
                                <th class="pb-6">Asset / Strategy</th>
                                <th class="pb-6">Side</th>
                                <th class="pb-6">Quantity</th>
                                <th class="pb-6">Price</th>
                                <th class="pb-6">P&L Contribution</th>
                                <th class="pb-6">Status</th>
                                <th class="pb-6 text-right">Timestamp</th>
                            </tr>
                        </thead>
                        <tbody class="text-sm">
                            ${trades.map(trade => html`
                                <tr key=${trade.id} class="border-b border-brand-border/50 hover:bg-brand-ivory/50 transition-all group">
                                    <td class="py-6 font-semibold text-brand-slate">
                                        <div class="flex items-center gap-3">
                                            <div class="w-8 h-8 rounded-lg bg-brand-slate/5 flex items-center justify-center text-[10px] font-bold text-brand-primary">${trade.symbol[0]}</div>
                                            ${trade.symbol}
                                        </div>
                                    </td>
                                    <td class="py-6">
                                        <span class="text-xs font-bold ${trade.type === 'BUY' ? 'text-brand-success' : 'text-brand-danger'} px-2 py-1 bg-${trade.type === 'BUY' ? 'brand-success' : 'brand-danger'}/10 rounded-lg">
                                            ${trade.type}
                                        </span>
                                    </td>
                                    <td class="py-6 text-brand-secondary font-medium">${trade.qty}</td>
                                    <td class="py-6 text-brand-slate font-mono font-medium">$${trade.price}</td>
                                    <td class="py-6 font-bold ${trade.pnl.startsWith('+') ? 'text-brand-success' : 'text-brand-danger'}">${trade.pnl}</td>
                                    <td class="py-6">
                                        <div class="flex items-center gap-2">
                                            <span class="w-2 h-2 rounded-full ${trade.status === 'EXECUTED' ? 'bg-brand-success shadow-[0_0_8px_rgba(22,163,74,0.5)]' : 'bg-brand-warning animate-pulse'}"></span>
                                            <span class="text-[10px] font-bold uppercase tracking-widest ${trade.status === 'EXECUTED' ? 'text-brand-success' : 'text-brand-warning'}">${trade.status}</span>
                                        </div>
                                    </td>
                                    <td class="py-6 text-right text-brand-secondary font-mono text-xs opacity-60">${trade.time}</td>
                                </tr>
                            `)}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}
