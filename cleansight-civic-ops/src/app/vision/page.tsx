"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Trophy, Users, Target, Map as MapIcon, Clock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export default function VisionPage() {
    return (
        <div className="bg-black text-white min-h-screen flex flex-col pt-20 overflow-hidden font-sans">
            <Navbar />

            {/* HERO SECTION */}
            <section className="relative min-h-[90vh] flex items-center justify-center px-6">
                {/* Dark grid background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,140,0,0.15),transparent_70%)]" />

                <div className="relative z-10 max-w-6xl mx-auto text-center space-y-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-6xl md:text-8xl font-black tracking-tighter uppercase"
                    >
                        <span className="bg-gradient-to-r from-orange-400 via-yellow-500 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,165,0,0.5)]">
                            Madurai Once Revered.
                        </span>
                        <br />
                        <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Now Reimagined.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-lg md:text-2xl text-zinc-400 max-w-3xl mx-auto font-medium"
                    >
                        CleanSight transforms civic responsibility into measurable impact.
                        Every citizen accountable. Every action rewarded.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        <Link href="/report">
                            <Button className="mt-8 bg-gradient-to-r from-orange-500 to-yellow-500 text-black px-10 py-7 text-xl font-bold rounded-full shadow-[0_0_30px_rgba(255,165,0,0.4)] hover:scale-105 transition-transform hover:shadow-[0_0_50px_rgba(255,165,0,0.6)]">
                                Join the Civic Movement
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* ACCOUNTABILITY SECTION */}
            <section className="py-32 px-6 bg-neutral-950 relative border-y border-neutral-900">
                <div className="max-w-6xl mx-auto text-center space-y-20">
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white uppercase">
                            Civic Responsibility Engine
                        </h2>
                        <p className="text-xl text-zinc-400 font-medium">Your City. Your Responsibility.</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            {
                                icon: <Target className="w-8 h-8" />,
                                title: "Report with Proof",
                                desc: "Upload geotagged waste issues with real-time validation."
                            },
                            {
                                icon: <Trophy className="w-8 h-8" />,
                                title: "Earn Civic Score",
                                desc: "Points assigned based on severity and validation."
                            },
                            {
                                icon: <Users className="w-8 h-8" />,
                                title: "Ward Leaderboards",
                                desc: "Healthy competition between neighborhoods."
                            },
                            {
                                icon: <ShieldCheck className="w-8 h-8" />,
                                title: "Municipal Resolution",
                                desc: "Track SLA-based cleaning performance."
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="bg-neutral-900/50 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col items-center text-center group"
                            >
                                <div className="text-orange-400 mb-6 p-4 rounded-2xl bg-orange-500/10 group-hover:bg-orange-500/20 group-hover:scale-110 transition-all duration-300">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CIVIC SCORE SECTION */}
            <section className="py-32 px-6 bg-black relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/5 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 space-y-8 text-center md:text-left">
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                            The Civic Score Protocol
                        </h2>
                        <p className="text-zinc-400 text-lg md:text-xl leading-relaxed">
                            CleanSight transforms responsibility into measurable civic credit.
                            Build your reputation. Improve your ward. Earn recognition for tangible actions.
                        </p>

                        <div className="grid grid-cols-2 gap-4 pt-4">
                            {[
                                { action: "Valid Report", pts: "+20" },
                                { action: "High Severity", pts: "+15" },
                                { action: "Before/After Upload", pts: "+10" },
                                { action: "False Report", pts: "-30" },
                            ].map((rule, idx) => (
                                <div key={idx} className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-xl flex justify-between items-center">
                                    <span className="text-sm font-medium text-zinc-300">{rule.action}</span>
                                    <span className={`text-sm font-bold ${rule.pts.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{rule.pts} pts</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 w-full max-w-md bg-neutral-900/80 backdrop-blur-xl p-8 rounded-3xl border border-neutral-800 shadow-[0_0_50px_rgba(255,165,0,0.1)]">
                        <h3 className="text-2xl font-bold mb-8 text-white flex items-center justify-center md:justify-start gap-3">
                            <Trophy className="text-yellow-500 w-6 h-6" /> Live Leaderboard
                        </h3>

                        <div className="space-y-4 font-mono">
                            <div className="flex justify-between items-center p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 relative overflow-hidden">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 to-yellow-500" />
                                <span className="font-bold text-white flex items-center gap-3">
                                    <span className="text-orange-500 text-lg">#1</span> Ward 12 – Anna Nagar
                                </span>
                                <span className="text-yellow-400 font-bold bg-yellow-500/10 px-3 py-1 rounded-lg">8,420 pts</span>
                            </div>

                            <div className="flex justify-between items-center p-4 rounded-xl bg-black/50 border border-neutral-800">
                                <span className="font-semibold text-zinc-200 flex items-center gap-3">
                                    <span className="text-zinc-400 text-lg">#2</span> Ward 8 – K.K Nagar
                                </span>
                                <span className="text-orange-400 font-bold bg-orange-500/10 px-3 py-1 rounded-lg">7,890 pts</span>
                            </div>

                            <div className="flex justify-between items-center p-4 rounded-xl bg-black/50 border border-neutral-800">
                                <span className="text-zinc-400 flex items-center gap-3">
                                    <span className="text-zinc-600 text-lg">#3</span> Ward 3 – Goripalayam
                                </span>
                                <span className="text-zinc-400 font-bold">6,540 pts</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SMART IMPACT MAP SECTION */}
            <section className="py-32 px-6 bg-neutral-950 relative border-y border-neutral-900">
                <div className="max-w-6xl mx-auto space-y-16">
                    <div className="text-center space-y-6">
                        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">Smart Impact Map</h2>
                        <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Real-time geographical insights powering Madurai's municipal response.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div className="p-8 border border-neutral-800 rounded-3xl bg-black flex flex-col items-center">
                            <AlertTriangle className="text-red-500 w-10 h-10 mb-4" />
                            <h4 className="text-lg font-bold text-white mb-2">Severity Heatmaps</h4>
                            <p className="text-sm text-zinc-500">Color-coded hotspots indicating high-priority accumulation zones requiring immediate action.</p>
                        </div>
                        <div className="p-8 border border-neutral-800 rounded-3xl bg-black flex flex-col items-center">
                            <Clock className="text-orange-500 w-10 h-10 mb-4" />
                            <h4 className="text-lg font-bold text-white mb-2">Live SLA Timers</h4>
                            <p className="text-sm text-zinc-500">Dynamic countdowns overlaid on map pins indicating municipal response deadlines.</p>
                        </div>
                        <div className="p-8 border border-neutral-800 rounded-3xl bg-black flex flex-col items-center">
                            <MapIcon className="text-yellow-500 w-10 h-10 mb-4" />
                            <h4 className="text-lg font-bold text-white mb-2">Ward Performance</h4>
                            <p className="text-sm text-zinc-500">Interactive ward boundaries displaying comparative resolution rates and civic scores.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="py-32 relative overflow-hidden flex items-center justify-center text-center px-6 bg-gradient-to-r from-orange-500 to-yellow-500">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay" />

                <div className="relative z-10 max-w-4xl mx-auto space-y-10">
                    <h2 className="text-5xl md:text-7xl font-black text-black tracking-tighter uppercase leading-[1.1]">
                        This Is Not an App.<br />It Is Civic Infrastructure.
                    </h2>

                    <p className="text-xl md:text-3xl text-black/80 font-bold max-w-2xl mx-auto">
                        The future of Madurai depends on accountable citizens.
                    </p>

                    <Link href="/login" className="inline-block mt-4">
                        <Button className="bg-black text-white hover:text-orange-400 px-12 py-8 text-2xl font-black uppercase tracking-widest rounded-full shadow-2xl hover:scale-110 transition-all duration-300">
                            Start Reporting
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
