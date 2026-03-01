"use client"

import { useAuthState } from "react-firebase-hooks/auth"
import { auth, db } from "@/lib/firebase"
import { useEffect, useState } from "react"
import { collection, query, where, getDocs } from "firebase/firestore"
import { ReportForm } from "@/components/citizen/ReportForm"
import { CivicRank } from "@/components/citizen/CivicRank"
import EliteTrackRecord from "@/components/citizen/EliteTrackRecord"
import CivicRoleCenter from "@/components/citizen/CivicRoleCenter"

export default function CitizenDashboard() {
    const [user] = useAuthState(auth)

    const [reports, setReports] = useState<any[]>([])
    const [stats, setStats] = useState({
        total: 0,
        valid: 0,
        false: 0,
        points: 0,
        highSeverity: 0,
    })

    useEffect(() => {
        if (!user?.uid) return;

        const fetchReports = async () => {
            const q = query(
                collection(db, "reports"),
                where("userId", "==", user.uid)
            )

            const snapshot = await getDocs(q)

            let total = 0
            let valid = 0
            let falseReports = 0
            let points = 0
            let highSeverity = 0
            const list: any[] = []

            snapshot.forEach((doc) => {
                const data = doc.data()
                total++
                if (data.status === "Resolved") {
                    valid++
                    if (data.severity === "High") {
                        highSeverity++
                    }
                }
                if (data.status === "Rejected") falseReports++
                points += data.pointsAwarded || 0
                list.push({ id: doc.id, ...data })
            })

            // Sort reports by newest first (assuming a createdAt field exists, if not this just keeps original order)
            list.sort((a, b) => {
                if (a.createdAt && b.createdAt) {
                    return b.createdAt.toMillis() - a.createdAt.toMillis()
                }
                return 0
            })

            setReports(list)
            setStats({ total, valid, false: falseReports, points, highSeverity })
        }

        fetchReports()
    }, [user])

    if (!user) return null

    return (
        <div className="space-y-12 pb-24">

            <div className="text-center space-y-4">
                <h1 className="text-5xl font-extrabold text-[#E6C76A] tracking-tight">
                    Welcome to CleanSight Madurai
                </h1>
                <p className="text-xl text-gray-400 font-medium">
                    Become the Guardian of Your Ward
                </p>
            </div>

            <CivicRank score={stats.points} />

            <ReportForm user={user} onReportSubmitted={() => {
                // To force a refresh, we can just bump a refresh state, but for now
                // we'll rely on real-time gamification where possible. 
                // A quick page reload is sufficient for hackathons if no refresh triggered.
            }} />

            <CivicRoleCenter points={stats.points} stats={stats} />

            <EliteTrackRecord reports={reports} stats={stats} />

        </div>
    )
}
