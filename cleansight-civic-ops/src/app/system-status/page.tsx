"use client";

import { motion } from "framer-motion";

const services = [
    {
        name: "Civic Reporting API",
        status: "Operational",
        uptime: "99.98%",
    },
    {
        name: "AI Severity Engine",
        status: "Operational",
        uptime: "99.92%",
    },
    {
        name: "Civic Score Processor",
        status: "Operational",
        uptime: "99.95%",
    },
    {
        name: "SLA Monitoring System",
        status: "Operational",
        uptime: "99.97%",
    },
    {
        name: "Database Infrastructure",
        status: "Operational",
        uptime: "99.99%",
    },
];

export default function SystemStatusPage() {
    return (
        <div className="bg-black text-white min-h-screen px-6 py-24">
            <div className="max-w-5xl mx-auto space-y-16">

                {/* HEADER */}
                <div className="space-y-4">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
                        System Status
                    </h1>
                    <p className="text-gray-400">
                        CleanSight Civic Intelligence – Real-Time Operational Transparency
                    </p>
                    <p className="text-green-400 font-semibold">
                        All Systems Operational
                    </p>
                </div>

                {/* SERVICE STATUS */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-semibold">Core Services</h2>

                    <div className="space-y-4">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.02 }}
                                className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl flex justify-between items-center"
                            >
                                <div>
                                    <p className="font-semibold">{service.name}</p>
                                    <p className="text-sm text-gray-400">
                                        30-Day Uptime: {service.uptime}
                                    </p>
                                </div>

                                <div className="flex items-center space-x-2">
                                    <span className="h-3 w-3 rounded-full bg-green-500"></span>
                                    <span className="text-green-400 text-sm font-medium">
                                        {service.status}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* INCIDENT HISTORY */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-semibold">Recent Incidents</h2>

                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-4">
                        <p className="text-gray-400">
                            No major incidents reported in the last 30 days.
                        </p>

                        <div className="border-t border-neutral-800 pt-4 text-sm text-gray-500">
                            Last Minor Degradation:
                            <br />
                            12 February – Temporary latency spike (14 minutes)
                            <br />
                            Resolved automatically by load balancing system.
                        </div>
                    </div>
                </section>

                {/* PERFORMANCE METRICS */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-semibold">Performance Metrics</h2>

                    <div className="grid md:grid-cols-3 gap-6">

                        <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
                            <p className="text-gray-400 text-sm">Average API Latency</p>
                            <p className="text-2xl font-bold text-white mt-2">12 ms</p>
                        </div>

                        <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
                            <p className="text-gray-400 text-sm">AI Processing Time</p>
                            <p className="text-2xl font-bold text-white mt-2">0.8 sec</p>
                        </div>

                        <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
                            <p className="text-gray-400 text-sm">Active Reports (Live)</p>
                            <p className="text-2xl font-bold text-white mt-2">342</p>
                        </div>

                    </div>
                </section>

                {/* INFRASTRUCTURE NOTE */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Infrastructure & Monitoring</h2>
                    <p className="text-gray-400 leading-relaxed">
                        CleanSight operates on secure cloud infrastructure with automated
                        health monitoring, failover systems, and continuous logging.
                        Critical services are monitored 24/7 with automated alerts for
                        performance degradation or SLA breach risks.
                    </p>
                </section>

                <div className="border-t border-neutral-800 pt-8 text-sm text-gray-500">
                    © {new Date().getFullYear()} CleanSight Civic Ops – System Transparency Portal
                </div>

            </div>
        </div>
    );
}
