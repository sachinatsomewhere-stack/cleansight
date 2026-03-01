"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { addDoc, collection, serverTimestamp, doc, updateDoc, increment } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { maduraiWards } from "@/data/maduraiWards"
import { uploadToCloudinary } from "@/lib/cloudinary"

const LocationPicker = dynamic(
    () => import("./LocationPicker").then((m) => m.LocationPicker),
    { ssr: false }
)

export function ReportForm({ user, onReportSubmitted }: any) {
    const [category, setCategory] = useState("")
    const [severity, setSeverity] = useState("Low")
    const [ward, setWard] = useState("")
    const [location, setLocation] = useState<any>(null)
    const [image, setImage] = useState<File | null>(null)
    const [beforeAfter, setBeforeAfter] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault()

        if (!user) return
        if (!category || !ward || !location || !image) {
            alert("Please complete all fields including uploading an image")
            return
        }

        try {
            setLoading(true)

            // 1️⃣ Upload image to Cloudinary
            const imageUrl = await uploadToCloudinary(image)

            // 2️⃣ Calculate points
            let points = 20 // valid report base

            if (severity === "High") points += 15
            if (beforeAfter) points += 10

            // 3️⃣ Save report to Firestore
            await addDoc(collection(db, "reports"), {
                userId: user.uid,
                category,
                severity,
                ward,
                location,
                imageUrl,
                status: "Pending",
                pointsAwarded: points,
                createdAt: serverTimestamp(),
            })

            // 4️⃣ Update user score
            await updateDoc(doc(db, "users", user.uid), {
                civicScore: increment(points),
                totalReports: increment(1),
                validReports: increment(1),
                pointsEarned: increment(points),
            })

            alert("Report submitted successfully ✅")

            // Reset form
            setImage(null)
            setCategory("")
            setWard("")
            setSeverity("Low")
            setBeforeAfter(false)
            setLoading(false)

        } catch (error) {
            console.error("Submit error:", error)
            alert("Something went wrong. Check console.")

            setLoading(false) // 🔥 IMPORTANT
        }
    }

    return (
        <section className="bg-[#111827] p-8 rounded-2xl space-y-6 border border-[#1F2937]">

            <h3 className="text-2xl text-[#E6C76A] font-semibold">
                Report Issue
            </h3>

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 bg-[#0B0F19] border border-[#1F2937] rounded-lg"
            >
                <option value="">Select Category</option>
                <option value="Garbage Overflow">Garbage Overflow</option>
                <option value="Drain Blockage">Drain Blockage</option>
                <option value="Illegal Dumping">Illegal Dumping</option>
            </select>

            <select
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="w-full p-3 bg-[#0B0F19] border border-[#1F2937] rounded-lg"
            >
                <option value="">Select Ward</option>
                {maduraiWards.map((ward) => (
                    <option key={ward.number} value={ward.number}>
                        Ward {ward.number} – {ward.name}
                    </option>
                ))}
            </select>

            <div className="flex gap-3">
                {["Low", "Medium", "High", "Critical"].map((lvl) => (
                    <button
                        key={lvl}
                        onClick={() => setSeverity(lvl)}
                        className={`px-4 py-2 rounded-lg border ${severity === lvl
                            ? "bg-[#C6A14A] text-black"
                            : "border-[#1F2937]"
                            }`}
                    >
                        {lvl}
                    </button>
                ))}
            </div>

            <LocationPicker onSelect={(latlng: any) => setLocation(latlng)} />

            <div className="space-y-4 border border-[#1F2937] p-4 rounded-lg bg-[#0B0F19]">
                <div>
                    <label className="text-sm font-medium text-gray-400 mb-2 block">Upload Evidence</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files?.[0] || null)}
                        className="w-full text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-500/10 file:text-yellow-500 hover:file:bg-yellow-500/20"
                    />
                </div>

                <label className="flex items-center gap-3 cursor-pointer mt-4">
                    <div className="relative flex items-center">
                        <input
                            type="checkbox"
                            className="peer appearance-none w-5 h-5 border border-gray-600 rounded bg-[#111827] checked:bg-yellow-500 checked:border-yellow-500 transition-all"
                            checked={beforeAfter}
                            onChange={(e) => setBeforeAfter(e.target.checked)}
                        />
                        <svg className="absolute w-4 h-4 left-0.5 top-0.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <span className="text-gray-300 text-sm">Include Before & After details <span className="text-green-400 font-bold ml-1">(+10 Points)</span></span>
                </label>
            </div>

            <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#C6A14A] to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black py-4 rounded-xl font-black text-lg shadow-[0_0_15px_rgba(234,179,8,0.2)] hover:shadow-[0_0_25px_rgba(234,179,8,0.4)] transition-all disabled:opacity-50"
            >
                {loading ? "Processing Upload..." : "Submit Report"}
            </button>
        </section>
    )
}
