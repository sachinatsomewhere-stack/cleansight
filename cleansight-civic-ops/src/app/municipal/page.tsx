"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ShieldAlert, AlertTriangle, KeyRound } from "lucide-react"

export default function MunicipalLogin() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")

       
        if (email === "officer@gmail.com" && password === "12345678") {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 800))
            router.push("/municipal/dashboard")
        } else {
            setIsLoading(false)
            setError("Invalid credentials. Please verify your officer clearance.")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0f18] text-white p-4 relative overflow-hidden">

            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="bg-[#111827]/80 backdrop-blur-xl border border-[#1F2937] p-8 rounded-3xl shadow-2xl relative overflow-hidden">

                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-red-500" />

                    <div className="flex flex-col items-center mb-8">
                        <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl flex items-center justify-center mb-4">
                            <ShieldAlert size={32} />
                        </div>
                        <h2 className="text-3xl font-black bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent text-center">
                            MUNICIPAL LOGIN
                        </h2>
                        <p className="text-sm font-medium text-gray-400 mt-2 text-center uppercase tracking-widest">
                            Authorized Personnel Only
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
                                Officer Email ID
                            </label>
                            <div className="relative">
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="officer!@gmail.com"
                                    className="w-full bg-[#0a0f18] border border-[#1F2937] text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all placeholder:text-gray-600 font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
                                Security Passcode
                            </label>
                            <div className="relative">
                                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-[#0a0f18] border border-[#1F2937] text-white pl-12 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all placeholder:text-gray-600 tracking-widest font-bold"
                                />
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-xl flex items-start gap-2 font-medium"
                            >
                                <AlertTriangle className="w-5 h-5 shrink-0" />
                                {error}
                            </motion.div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-black py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(220,38,38,0.2)] hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] mt-4 text-lg uppercase tracking-wider flex justify-center items-center"
                        >
                            {isLoading ? (
                                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                "Access Control Center"
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-[#1F2937] text-center">
                        <p className="text-xs text-gray-500 font-medium tracking-wide">
                            MADURAI CITY CORPORATION • COMPLIANCE DIVISION
                        </p>
                        <p className="text-[10px] text-gray-600 mt-2">
                            Access is logged and monitored. Unauthorized entry is strictly prohibited under SLA acts.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
