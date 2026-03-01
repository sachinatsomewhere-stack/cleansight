"use client"

import { ReactNode } from "react"
import { logoutUser } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function CitizenLayout({ children }: { children: ReactNode }) {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await logoutUser();
            router.push("/login");
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <div className="min-h-screen bg-[#0B0F19] text-white">
            <header className="border-b border-[#1F2937] p-6 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-[#E6C76A]">
                    CleanSight – Madurai
                </h1>

                <button
                    onClick={handleLogout}
                    className="text-red-400 hover:text-red-500">
                    Logout
                </button>
            </header>

            <main className="p-6 max-w-7xl mx-auto space-y-16">
                {children}
            </main>
        </div>
    )
}
