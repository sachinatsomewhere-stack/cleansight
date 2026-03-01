"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
    return (
        <div className="bg-[#0B0B0F] text-white min-h-screen flex flex-col font-sans selection:bg-primary/30">
            <Navbar />

            <main className="flex-grow pt-32 px-6 pb-24 max-w-5xl mx-auto w-full space-y-16">
                <div className="space-y-4">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
                        Privacy Protocol
                    </h1>
                    <p className="text-gray-400">
                        Version 1.0 – Institutional Data Governance Framework
                    </p>
                    <p className="text-gray-400">
                        Effective Date: {new Date().toLocaleDateString()}
                    </p>
                </div>

                {/* 1. INTRODUCTION */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">1. Introduction</h2>
                    <p className="text-gray-400 leading-relaxed">
                        CleanSight Civic Ops (“CleanSight”, “we”, “our”, “the Platform”)
                        is committed to protecting the privacy, integrity, and security
                        of all users including citizens, municipal officers, and
                        administrative authorities.
                    </p>
                    <p className="text-gray-400 leading-relaxed">
                        This Privacy Protocol outlines how we collect, use, process,
                        store, and protect personal and operational data within
                        the CleanSight ecosystem.
                    </p>
                </section>

                {/* 2. SCOPE */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">2. Scope of Policy</h2>
                    <p className="text-gray-400">
                        This policy applies to:
                    </p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                        <li>All users of the CleanSight web and mobile platforms</li>
                        <li>Municipal authorities accessing dashboards</li>
                        <li>Administrative system operators</li>
                        <li>All civic reporting interactions</li>
                    </ul>
                </section>

                {/* 3. DATA COLLECTION */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">3. Data We Collect</h2>

                    <h3 className="text-lg font-semibold mt-4">3.1 Account Information</h3>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                        <li>Name</li>
                        <li>Email address</li>
                        <li>Ward or locality</li>
                        <li>User role (Citizen / Municipal / Admin)</li>
                    </ul>

                    <h3 className="text-lg font-semibold mt-4">3.2 Civic Report Data</h3>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                        <li>Uploaded waste or issue images</li>
                        <li>GPS coordinates</li>
                        <li>Timestamp of submission</li>
                        <li>Severity classification</li>
                        <li>Status updates</li>
                    </ul>

                    <h3 className="text-lg font-semibold mt-4">3.3 System & Technical Metadata</h3>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                        <li>IP address</li>
                        <li>Device type</li>
                        <li>Browser information</li>
                        <li>Session logs</li>
                    </ul>
                </section>

                {/* 4. PURPOSE */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">4. Purpose of Data Processing</h2>
                    <p className="text-gray-400">
                        Data is processed strictly for civic governance purposes:
                    </p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                        <li>Validating civic issue reports</li>
                        <li>Severity classification</li>
                        <li>SLA monitoring</li>
                        <li>Civic Score calculation</li>
                        <li>Fraud detection</li>
                        <li>Performance analytics</li>
                    </ul>
                    <p className="text-gray-400 mt-2">
                        CleanSight does not sell or monetize personal user data.
                    </p>
                </section>

                {/* 5. AI & AUTOMATION */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">5. AI & Automated Processing</h2>
                    <p className="text-gray-400 leading-relaxed">
                        CleanSight utilizes automated systems for severity detection,
                        duplicate image recognition, and geolocation validation.
                    </p>
                    <p className="text-gray-400 leading-relaxed">
                        All automated decisions impacting Civic Score are subject to
                        administrative review.
                    </p>
                </section>

                {/* 6. DATA SHARING */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">6. Data Sharing & Disclosure</h2>
                    <p className="text-gray-400">
                        CleanSight may share:
                    </p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                        <li>Anonymized aggregated analytics with municipal authorities</li>
                        <li>Operational metrics for Smart City dashboards</li>
                    </ul>
                    <p className="text-gray-400 mt-2">
                        No personal data is publicly displayed.
                    </p>
                </section>

                {/* 7. DATA RETENTION */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">7. Data Retention</h2>
                    <p className="text-gray-400">
                        Active reports are stored for operational use.
                        Resolved cases may be archived for performance analytics.
                        Users may request deletion of their account data
                        subject to municipal audit requirements.
                    </p>
                </section>

                {/* 8. SECURITY */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">8. Security Measures</h2>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                        <li>Encrypted transmission (HTTPS / TLS)</li>
                        <li>Encrypted storage</li>
                        <li>Role-Based Access Control (RBAC)</li>
                        <li>Secure cloud hosting</li>
                        <li>Continuous monitoring</li>
                        <li>Administrative audit logs</li>
                    </ul>
                </section>

                {/* 9. USER RIGHTS */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">9. User Rights</h2>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                        <li>Access personal data</li>
                        <li>Correct inaccurate information</li>
                        <li>Request deletion</li>
                        <li>Withdraw consent where applicable</li>
                    </ul>
                </section>

                {/* 10. CHILDREN */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">10. Children's Privacy</h2>
                    <p className="text-gray-400">
                        CleanSight is not intended for users under 18 without guardian supervision.
                        We do not knowingly collect data from minors.
                    </p>
                </section>

                {/* 11. THIRD PARTY */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">11. Third-Party Services</h2>
                    <p className="text-gray-400">
                        CleanSight may use trusted cloud, authentication, and mapping
                        services that meet security compliance standards.
                    </p>
                </section>

                {/* 12. POLICY UPDATES */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">12. Policy Updates</h2>
                    <p className="text-gray-400">
                        This Privacy Protocol may be updated periodically to reflect
                        regulatory, technological, or operational changes.
                    </p>
                </section>

                {/* 13. CONTACT */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">13. Contact Information</h2>
                    <p className="text-gray-400">
                        CleanSight Civic Data Governance Office
                    </p>
                    <p className="text-gray-400">
                        Email: privacy@cleansight.gov
                    </p>
                    <p className="text-gray-400">
                        Madurai Smart Civic Division
                    </p>
                </section>

            </main>

            <Footer />
        </div>
    );
}
