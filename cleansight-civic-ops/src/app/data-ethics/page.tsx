"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function DataEthicsPage() {
    return (
        <div className="bg-[#0B0B0F] text-white min-h-screen flex flex-col font-sans selection:bg-primary/30">
            <Navbar />

            <main className="flex-grow pt-32 px-6 pb-24 max-w-5xl mx-auto w-full space-y-16">
                {/* HEADER */}
                <div className="space-y-4">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
                        Data Ethics Framework
                    </h1>
                    <p className="text-gray-400">
                        CleanSight Civic Intelligence – Responsible Data Governance Charter
                    </p>
                    <p className="text-gray-400">
                        Effective Date: {new Date().toLocaleDateString()}
                    </p>
                </div>

                {/* 1. ETHICAL FOUNDATION */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">1. Ethical Foundation</h2>
                    <p className="text-gray-400 leading-relaxed">
                        CleanSight operates on the principle that civic data belongs to the
                        community it represents. We treat all collected information with
                        integrity, fairness, and accountability.
                    </p>
                    <p className="text-gray-400 leading-relaxed">
                        Our mission is to improve public infrastructure without compromising
                        individual dignity or privacy.
                    </p>
                </section>

                {/* 2. CORE PRINCIPLES */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">2. Core Ethical Principles</h2>

                    <div className="space-y-6 text-gray-400">

                        <div>
                            <h3 className="font-semibold text-white">2.1 Transparency</h3>
                            <p>
                                All data usage, AI decision-making, and scoring mechanisms are
                                clearly documented and reviewable.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white">2.2 Accountability</h3>
                            <p>
                                CleanSight ensures administrative oversight for automated
                                decisions, especially those impacting Civic Score or report status.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white">2.3 Fairness</h3>
                            <p>
                                No individual or ward is unfairly penalized due to system bias.
                                AI models are monitored for consistency and neutrality.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white">2.4 Data Minimization</h3>
                            <p>
                                Only the minimum necessary data is collected to achieve
                                operational objectives.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white">2.5 Public Benefit</h3>
                            <p>
                                Data is used solely to improve sanitation systems, municipal
                                efficiency, and citizen engagement.
                            </p>
                        </div>

                    </div>
                </section>

                {/* 3. AI RESPONSIBILITY */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">3. Responsible AI Usage</h2>
                    <p className="text-gray-400 leading-relaxed">
                        CleanSight employs AI for severity classification, fraud detection,
                        and geospatial validation. AI systems operate under human
                        supervision and are regularly reviewed for bias and accuracy.
                    </p>
                    <p className="text-gray-400 leading-relaxed">
                        Users have the right to request review of AI-driven decisions.
                    </p>
                </section>

                {/* 4. CIVIC SCORE ETHICS */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">4. Civic Score Integrity</h2>
                    <p className="text-gray-400">
                        Civic Scores are calculated transparently based on report
                        validation, severity accuracy, and consistency.
                    </p>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                        <li>No arbitrary penalties</li>
                        <li>No hidden scoring adjustments</li>
                        <li>Administrative audit trail maintained</li>
                    </ul>
                </section>

                {/* 5. NON-MONETIZATION */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">5. No Data Monetization</h2>
                    <p className="text-gray-400">
                        CleanSight does not sell, rent, or commercialize personal user data.
                        Civic data remains within the public governance ecosystem.
                    </p>
                </section>

                {/* 6. INCLUSIVITY */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">6. Inclusivity & Accessibility</h2>
                    <p className="text-gray-400">
                        CleanSight ensures equitable access to reporting tools across
                        demographics and wards. Technology should reduce inequality,
                        not reinforce it.
                    </p>
                </section>

                {/* 7. CONTINUOUS REVIEW */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">7. Continuous Ethical Review</h2>
                    <p className="text-gray-400">
                        Our Data Ethics framework is periodically reviewed in collaboration
                        with civic authorities and technical experts to ensure alignment
                        with evolving governance standards.
                    </p>
                </section>

                {/* 8. CONTACT */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">8. Ethics & Governance Contact</h2>
                    <p className="text-gray-400">
                        CleanSight Civic Ethics Committee
                    </p>
                    <p className="text-gray-400">
                        Email: ethics@cleansight.gov
                    </p>
                    <p className="text-gray-400">
                        Madurai Smart Civic Division
                    </p>
                </section>

                <div className="border-t border-neutral-800 pt-8 text-sm text-gray-500">
                    © {new Date().getFullYear()} CleanSight Civic Ops. Ethical Intelligence Framework.
                </div>
            </main>

            <Footer />
        </div>
    );
}
