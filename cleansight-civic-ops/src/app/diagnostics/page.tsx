"use client";

import { motion } from "framer-motion";
import { Activity, Cpu, Database, AlertTriangle, ShieldCheck, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function DiagnosticsPage() {
    return (
        <div className="bg-[#0B0B0F] text-white min-h-screen flex flex-col font-sans selection:bg-primary/30">
            <Navbar />

            <main className="flex-grow pt-20 gold-grid-bg">
                {/* HERO */}
                <section className="min-h-[70vh] flex items-center justify-center px-6 relative border-b border-white/5">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12),transparent_70%)]" />

                    <div className="max-w-5xl mx-auto text-center space-y-8 z-10">
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-5xl md:text-7xl font-black uppercase tracking-tighter liquid-gold-text"
                        >
                            Civic Intelligence Control Layer
                        </motion.h1>

                        <p className="text-slate-400 text-lg max-w-3xl mx-auto font-light leading-relaxed">
                            Real-time monitoring of citizen reports, SLA performance,
                            AI validation, and ward-level operational efficiency.
                        </p>

                        <Button className="bg-primary text-black hover:bg-yellow-400 px-10 py-7 rounded-full text-xl font-black uppercase tracking-widest shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all hover:scale-105 mt-8">
                            View System Logs
                        </Button>
                    </div>
                </section>

                {/* SYSTEM HEALTH */}
                <section className="py-24 px-6 bg-black/40 border-b border-white/5">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
                        {[
                            { icon: <Cpu className="w-8 h-8" />, title: "AI Accuracy", value: "97.8%", status: "Optimal" },
                            { icon: <Activity className="w-8 h-8" />, title: "Active Reports", value: "328", status: "Live" },
                            { icon: <AlertTriangle className="w-8 h-8" />, title: "SLA Risk", value: "12 Cases", status: "Monitor" },
                            { icon: <Database className="w-8 h-8" />, title: "Server Latency", value: "14ms", status: "Stable" }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05 }}
                                className="glass gold-border p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group"
                            >
                                <div className="text-primary mb-6 gold-glow inline-flex p-4 rounded-xl bg-primary/10 border border-primary/20">
                                    {item.icon}
                                </div>
                                <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">{item.title}</h3>
                                <p className="text-4xl font-black mt-4 tracking-tighter liquid-gold-text">{item.value}</p>
                                <p className={`text-xs font-bold mt-4 uppercase tracking-widest ${item.status === 'Optimal' || item.status === 'Stable' ? 'text-emerald-500' : 'text-amber-500'}`}>{item.status}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* SEVERITY ANALYSIS */}
                <section className="py-24 px-6 bg-[#0B0B0F] border-b border-white/5 relative">
                    <div className="max-w-5xl mx-auto text-center space-y-10 z-10 relative">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase liquid-gold-text">
                            Severity Intelligence Matrix
                        </h2>

                        <div className="glass gold-border p-12 rounded-[2.5rem] shadow-2xl">
                            <div className="space-y-6 text-left w-full">
                                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                                    <span className="text-lg font-bold uppercase tracking-widest text-white">High Severity (Health Risk)</span>
                                    <div className="flex items-center gap-4">
                                        <span className="text-2xl font-black text-red-500">18%</span>
                                        <span className="text-[10px] bg-red-500/10 text-red-500 px-3 py-1 rounded-full border border-red-500/20 font-black tracking-widest uppercase">Critical</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-b border-white/5 pb-6 pt-2">
                                    <span className="text-lg font-bold uppercase tracking-widest text-white">Medium Severity</span>
                                    <div className="flex items-center gap-4">
                                        <span className="text-2xl font-black text-amber-500">42%</span>
                                        <span className="text-[10px] bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full border border-amber-500/20 font-black tracking-widest uppercase">Elevated</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    <span className="text-lg font-bold uppercase tracking-widest text-white">Low Severity</span>
                                    <div className="flex items-center gap-4">
                                        <span className="text-2xl font-black text-emerald-500">40%</span>
                                        <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full border border-emerald-500/20 font-black tracking-widest uppercase">Nominal</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SLA BREACH MONITOR */}
                <section className="py-24 px-6 bg-black/40 border-b border-white/5">
                    <div className="max-w-5xl mx-auto space-y-10">
                        <div className="text-center">
                            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase liquid-gold-text">
                                SLA Breach Monitor
                            </h2>
                            <p className="text-slate-400 mt-4 max-w-2xl mx-auto font-light leading-relaxed">
                                Live escalation triggers and ward-level risk scoring to enforce municipal accountability.
                            </p>
                        </div>

                        <div className="glass gold-border rounded-[2.5rem] overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-white/10 text-[11px] font-black uppercase tracking-widest text-slate-500 bg-white/[0.02]">
                                            <th className="p-6">Case ID</th>
                                            <th className="p-6">Ward</th>
                                            <th className="p-6">Time Remaining</th>
                                            <th className="p-6">Risk</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        <tr className="hover:bg-white/[0.02] transition-colors">
                                            <td className="p-6 font-mono text-white text-sm">#CX1203</td>
                                            <td className="p-6 font-bold text-slate-300">Ward 8</td>
                                            <td className="p-6 font-bold text-red-400 flex items-center gap-2"><Clock className="w-4 h-4" /> 45 min</td>
                                            <td className="p-6"><span className="text-[10px] bg-red-500/10 text-red-500 px-3 py-1 rounded-full border border-red-500/20 font-black tracking-widest uppercase">🔴 Critical</span></td>
                                        </tr>
                                        <tr className="hover:bg-white/[0.02] transition-colors bg-amber-500/5">
                                            <td className="p-6 font-mono text-white text-sm">#CX1290</td>
                                            <td className="p-6 font-bold text-slate-300">Ward 3</td>
                                            <td className="p-6 font-bold text-amber-400 flex items-center gap-2"><Clock className="w-4 h-4" /> 2 hrs</td>
                                            <td className="p-6"><span className="text-[10px] bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full border border-amber-500/20 font-black tracking-widest uppercase">🟠 Medium</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FRAUD DETECTION */}
                <section className="py-24 px-6 bg-[#0B0B0F]">
                    <div className="max-w-4xl mx-auto text-center space-y-12">
                        <div className="space-y-6">
                            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase liquid-gold-text">
                                Integrity & Fraud Detection
                            </h2>
                            <p className="text-xl text-slate-400 font-light leading-relaxed">
                                CleanSight continuously validates reports using AI pattern
                                recognition and geospatial verification to filter out noise.
                            </p>
                        </div>

                        <div className="glass p-10 border border-primary/20 rounded-[2.5rem] shadow-[0_0_50px_rgba(212,175,55,0.1)]">
                            <div className="space-y-6 text-left">
                                <div className="flex justify-between items-center p-6 bg-red-500/5 rounded-2xl border border-red-500/10">
                                    <span className="font-bold uppercase tracking-widest text-slate-300 flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-red-500" /> Duplicate Reports Flagged</span>
                                    <span className="text-3xl font-black text-red-500">21</span>
                                </div>
                                <div className="flex justify-between items-center p-6 bg-amber-500/5 rounded-2xl border border-amber-500/10">
                                    <span className="font-bold uppercase tracking-widest text-slate-300 flex items-center gap-3"><MapPin className="w-5 h-5 text-amber-500" /> Geo Mismatch Alerts</span>
                                    <span className="text-3xl font-black text-amber-500">7</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FINAL */}
                <section className="py-32 relative overflow-hidden flex items-center justify-center text-center px-6 bg-gradient-to-r from-orange-500 to-yellow-500">
                    <div className="relative z-10 max-w-4xl mx-auto space-y-10">
                        <h2 className="text-5xl md:text-7xl font-black text-black tracking-tighter uppercase leading-[1.1]">
                            Transparency Is Civic Power.
                        </h2>

                        <p className="text-xl md:text-3xl text-black/80 font-bold max-w-2xl mx-auto">
                            When intelligence meets accountability, cities evolve.
                        </p>

                        <Link href="/dashboard" className="inline-block mt-4">
                            <Button className="bg-black text-white hover:text-orange-400 px-12 py-8 text-2xl font-black uppercase tracking-widest rounded-full shadow-2xl hover:scale-110 transition-all duration-300">
                                Explore System Architecture
                            </Button>
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
