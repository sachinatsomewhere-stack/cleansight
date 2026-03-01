"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Badge } from "@/components/ui/badge"
import { Phone, AlertTriangle, LogOut } from "lucide-react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"

// Dynamically import WardMap to avoid SSR issues with Leaflet
const WardMap = dynamic(() => import("@/components/WardMap"), { ssr: false })

type Report = {
    id: string
    ward: string
    area: string
    issue: string
    severity: "Low" | "Medium" | "High" | "Critical"
    reportedAt: string
    status: "Pending" | "In Progress" | "Resolved"
    cleanerPhone: string
    lat?: number
    lng?: number
}

const initialReports: Report[] = [
    {
        id: "RPT-001",
        ward: "12",
        area: "Anna Nagar",
        issue: "Garbage Overflow",
        severity: "Critical",
        reportedAt: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(), // > 24 hours ago
        status: "Pending",
        cleanerPhone: "9876543210",
        lat: 9.9272,
        lng: 78.1408
    },
    {
        id: "RPT-002",
        ward: "18",
        area: "KK Nagar",
        issue: "Drain Blockage",
        severity: "High",
        reportedAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
        status: "In Progress",
        cleanerPhone: "9876512345",
        lat: 9.9190,
        lng: 78.1400
    },
    {
        id: "RPT-003",
        ward: "12",
        area: "Shenoy Nagar",
        issue: "Street Light Broken",
        severity: "Medium",
        reportedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        status: "Pending",
        cleanerPhone: "9876599999",
        lat: 9.9320,
        lng: 78.1350
    }
]

export default function MunicipalDashboard() {
    const router = useRouter()
    const [selectedWard, setSelectedWard] = useState<string | null>(null)
    const [reports, setReports] = useState<Report[]>(initialReports)

    const wardReports = selectedWard
        ? reports.filter(r => r.ward === selectedWard || `Ward ${r.ward}` === selectedWard)
        : reports

    const slaBreached = (date: string) => {
        const diff =
            (new Date().getTime() - new Date(date).getTime()) /
            (1000 * 60 * 60)
        return diff > 24
    }

    const handleLogout = () => {
        // Basic logout logic for hardcoded auth
        router.push("/municipal")
    }

    return (
        <div className="min-h-screen bg-[#0a0f18] text-white p-6 md:p-10 relative overflow-hidden">

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto space-y-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#111827]/80 backdrop-blur-md border border-[#1F2937] p-6 rounded-2xl shadow-xl">
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-3xl md:text-4xl font-black bg-gradient-to-r from-[#E6C76A] to-yellow-500 bg-clip-text text-transparent"
                        >
                            Municipal Control Center
                        </motion.h1>
                        <p className="text-gray-400 mt-2 font-medium">Madurai City Corporation SLA & Dispatch Monitor</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-gray-200">officer!@gmail.com</p>
                            <p className="text-xs text-green-400">Authenticated • Secure Connection</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-colors border border-red-500/20"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Map Section */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                Real-time Ward Map
                            </h2>
                            {selectedWard && (
                                <button
                                    onClick={() => setSelectedWard(null)}
                                    className="text-sm bg-[#1F2937] hover:bg-[#374151] px-4 py-1.5 rounded-full transition-colors border border-gray-700"
                                >
                                    View All Wards
                                </button>
                            )}
                        </div>
                        <WardMap reports={reports} setSelectedWard={setSelectedWard} />
                    </div>

                    {/* SLA Overviews */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white">SLA Overview</h2>

                        <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-6 shadow-lg">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20 text-red-500">
                                    <AlertTriangle className="w-8 h-8" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 font-medium tracking-wide uppercase">Critical SLA Breaches</p>
                                    <p className="text-3xl font-black text-red-400">
                                        {reports.filter(r => slaBreached(r.reportedAt) && r.status !== "Resolved").length}
                                    </p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-800 rounded-full h-2">
                                <div className="bg-red-500 h-2 rounded-full" style={{ width: '30%' }} />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Target resolution under 24hrs</p>
                        </div>

                        <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-6 shadow-lg">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-yellow-500/10 rounded-xl border border-yellow-500/20 text-yellow-500">
                                    <AlertTriangle className="w-8 h-8" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 font-medium tracking-wide uppercase">Active Incidents</p>
                                    <p className="text-3xl font-black text-white">
                                        {reports.filter(r => r.status !== "Resolved").length}
                                    </p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-4">
                                <div className="bg-[#0a0f18] px-3 py-2 rounded-lg border border-[#1F2937]">
                                    <p className="text-xs text-gray-500">High</p>
                                    <p className="text-lg font-bold text-orange-400 bg-clip-text">
                                        {reports.filter(r => r.severity === 'High' && r.status !== "Resolved").length}
                                    </p>
                                </div>
                                <div className="bg-[#0a0f18] px-3 py-2 rounded-lg border border-[#1F2937]">
                                    <p className="text-xs text-gray-500">Critical</p>
                                    <p className="text-lg font-bold text-red-400 bg-clip-text">
                                        {reports.filter(r => r.severity === 'Critical' && r.status !== "Resolved").length}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reports Listing */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">
                        {selectedWard ? `Reports for Ward ${selectedWard.replace('Ward ', '')}` : 'All Active Reports'}
                    </h2>

                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {wardReports.map(report => {
                            const isBreached = slaBreached(report.reportedAt) && report.status !== "Resolved"

                            return (
                                <div
                                    key={report.id}
                                    className={`bg-[#111827]/80 backdrop-blur-sm border rounded-2xl transition-all hover:scale-[1.02] ${isBreached
                                        ? "border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.15)]"
                                        : "border-[#1F2937] hover:border-[#374151]"
                                        }`}
                                >
                                    <div className="p-6 space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-100 mb-1">
                                                    {report.issue}
                                                </h3>
                                                <p className="text-sm text-gray-400 font-medium">
                                                    {report.area} <span className="opacity-50 mx-1">•</span> Ward {report.ward}
                                                </p>
                                            </div>
                                            <div className={`px-3 py-1 text-xs font-bold rounded-full ${report.severity === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                                                report.severity === 'High' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                                                    'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                                                }`}>
                                                {report.severity}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <span className="text-sm text-gray-500 font-medium">Status:</span>
                                            <span className={`text-sm font-bold ${report.status === 'Resolved' ? 'text-green-400' :
                                                report.status === 'In Progress' ? 'text-blue-400' : 'text-yellow-400'
                                                }`}>
                                                {report.status}
                                            </span>
                                        </div>

                                        {isBreached && (
                                            <div className="bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-lg flex items-center gap-2">
                                                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                                                <span className="text-xs text-red-400 font-bold">
                                                    24hr SLA Breach – Immediate Action Required
                                                </span>
                                            </div>
                                        )}

                                        <div className="pt-4 border-t border-[#1F2937]">
                                            <a
                                                href={`tel:${report.cleanerPhone}`}
                                                className="flex items-center justify-center gap-2 w-full py-3 bg-[#1F2937] hover:bg-[#374151] rounded-xl text-yellow-400 font-bold transition-colors"
                                            >
                                                <Phone size={18} />
                                                Dispatch to Cleaner ({report.cleanerPhone})
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}

                        {wardReports.length === 0 && (
                            <div className="col-span-full py-12 text-center border-2 border-dashed border-[#1F2937] rounded-3xl">
                                <p className="text-gray-500 text-lg">No active reports found for this selection.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
