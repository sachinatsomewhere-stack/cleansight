import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="py-12 border-t border-white/5 bg-black/80">
            <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-slate-500" />
                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest">CleanSight AI Ops © 2026</span>
                </div>
                <div className="flex items-center gap-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                    <Link href="/privacy" className="hover:text-primary cursor-pointer transition-colors">Privacy Protocol</Link>
                    <Link href="/data-ethics" className="hover:text-primary cursor-pointer transition-colors">Data Ethics</Link>
                    <Link href="/system-status" className="hover:text-primary cursor-pointer transition-colors">System Status</Link>
                </div>
            </div>
        </footer>
    );
}
