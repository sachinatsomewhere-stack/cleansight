"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginWithGoogle, loginAnonymously, loginWithEmail, registerWithEmail, getUserRole } from "@/lib/auth";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineRemoveRedEye, MdEmail, MdLock, MdArrowForward } from "react-icons/md";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function LoginPage() {
    const [loginType, setLoginType] = useState<"citizen" | "municipal">("citizen");
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const routeUser = async (uid: string) => {
        const role = await getUserRole(uid);
        if (role === "admin") router.push("/admin");
        else if (role === "municipal") router.push("/municipal");
        else router.push("/citizen");
    };

    const handleEmailAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            if (isSignUp) {
                const user = await registerWithEmail(email, password);
                try {
                    // Set default role for new email users
                    await setDoc(doc(db, "users", user.uid), {
                        email: user.email,
                        role: "citizen",
                        createdAt: new Date().toISOString()
                    }, { merge: true });
                } catch (dbError) {
                    console.error("Error saving user role to Firestore:", dbError);
                }
                await routeUser(user.uid);
            } else {
                try {
                    const user = await loginWithEmail(email, password);
                    await routeUser(user.uid);
                } catch (loginErr: any) {
                    // Auto-register the hardcoded officier account if login fails (e.g., user not found)
                    if (loginType === "municipal" && email === "officier@gmail.com") {
                        try {
                            const user = await registerWithEmail(email, password);
                            await setDoc(doc(db, "users", user.uid), {
                                email: user.email,
                                role: "municipal",
                                createdAt: new Date().toISOString()
                            }, { merge: true });
                            await routeUser(user.uid);
                            return;
                        } catch (registerErr) {
                            console.error("Auto-registration for officier failed:", registerErr);
                            throw loginErr; // Throw original login error if registration also fails
                        }
                    } else {
                        throw loginErr;
                    }
                }
            }
        } catch (err: any) {
            setError(err.message || "Authentication failed. Please try again.");
            setLoading(false);
        }
    };

    const handleSocialLogin = async (method: "google" | "anonymous") => {
        setLoading(true);
        setError("");
        try {
            const user = method === "google" ? await loginWithGoogle() : await loginAnonymously();

            if (method === "google") {
                try {
                    // Ensure google users have a role document
                    await setDoc(doc(db, "users", user.uid), {
                        email: user.email || null,
                        role: await getUserRole(user.uid) || "citizen",
                        lastLogin: new Date().toISOString()
                    }, { merge: true });
                } catch (dbError) {
                    console.error("Error saving Google user role to Firestore:", dbError);
                }
            }

            await routeUser(user.uid);
        } catch (err: any) {
            setError(err.message || "Failed to login. Please try again.");
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-white">
            {/* Soft Ambient Background Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-50/60 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-amber-50/50 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/40 blur-[80px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full max-w-md bg-white/80 border border-white/60 p-10 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] relative z-10 backdrop-blur-2xl"
            >
                <div className="text-center mb-8">
                    <motion.h1
                        layout="position"
                        className="text-4xl font-extrabold bg-gradient-to-br from-gray-900 via-gray-700 to-gray-800 text-transparent bg-clip-text tracking-tight pb-1"
                    >
                        CleanSight
                    </motion.h1>
                    <motion.p layout="position" className="text-gray-500 mt-2 font-medium text-sm tracking-wide">
                        {loginType === "municipal" ? "Municipal Corporation Portal" : isSignUp ? "Create your citizen account" : "Civic Ops • Madurai"}
                    </motion.p>
                </div>

                <div className="flex bg-gray-100 p-1.5 rounded-xl mb-6 shadow-inner">
                    <button
                        type="button"
                        onClick={() => {
                            setLoginType("citizen");
                            setEmail("");
                            setPassword("");
                        }}
                        className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${loginType === "citizen" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                    >
                        Citizen
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setLoginType("municipal");
                            setIsSignUp(false);
                            setEmail("officier@gmail.com");
                            setPassword("12345678");
                        }}
                        className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${loginType === "municipal" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                    >
                        Officier
                    </button>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-red-50/80 border border-red-100 text-red-600 p-3.5 rounded-2xl text-sm text-center mb-6 shadow-sm backdrop-blur-sm font-medium"
                    >
                        {error}
                    </motion.div>
                )}

                <form onSubmit={handleEmailAuth} className="space-y-4 mb-6" suppressHydrationWarning>
                    <div className="space-y-4">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <MdEmail className="text-gray-400 text-lg group-focus-within:text-gray-700 transition-colors" />
                            </div>
                            <input
                                suppressHydrationWarning
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email address"
                                required
                                className="w-full pl-11 pr-4 py-3.5 bg-white/60 border border-gray-200 text-gray-800 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all outline-none placeholder:text-gray-400 backdrop-blur-sm"
                            />
                        </div>

                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <MdLock className="text-gray-400 text-lg group-focus-within:text-gray-700 transition-colors" />
                            </div>
                            <input
                                suppressHydrationWarning
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                                required
                                minLength={6}
                                className="w-full pl-11 pr-4 py-3.5 bg-white/60 border border-gray-200 text-gray-800 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all outline-none placeholder:text-gray-400 backdrop-blur-sm"
                            />
                        </div>
                    </div>

                    <button
                        suppressHydrationWarning
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white py-3.5 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:hover:shadow-md group mt-2"
                    >
                        {loading ? "Processing..." : isSignUp ? "Create Account" : "Sign In"}
                        {!loading && <MdArrowForward className="text-lg group-hover:translate-x-1 transition-transform" />}
                    </button>
                </form>

                {loginType === "citizen" && (
                    <>
                        <div className="relative flex py-2 items-center mb-6">
                            <div className="flex-grow border-t border-gray-200"></div>
                            <span className="flex-shrink-0 mx-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Or continue with</span>
                            <div className="flex-grow border-t border-gray-200"></div>
                        </div>

                        <div className="space-y-3">
                            <button
                                suppressHydrationWarning
                                type="button"
                                onClick={() => handleSocialLogin("google")}
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 transition-all border border-gray-200 py-3.5 rounded-xl font-semibold text-gray-700 shadow-sm hover:shadow disabled:opacity-50"
                            >
                                <FcGoogle className="text-xl" />
                                Google
                            </button>

                            <button
                                suppressHydrationWarning
                                type="button"
                                onClick={() => handleSocialLogin("anonymous")}
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-3 bg-gray-50 hover:bg-gray-100 text-gray-700 transition-all border border-gray-200 py-3.5 rounded-xl font-semibold hover:shadow-sm disabled:opacity-50"
                            >
                                <MdOutlineRemoveRedEye className="text-xl" />
                                Guest Access
                            </button>
                        </div>

                        <div className="mt-8 text-center text-sm">
                            <span className="text-gray-500">
                                {isSignUp ? "Already have an account? " : "Don't have an account? "}
                            </span>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsSignUp(!isSignUp);
                                    setError("");
                                }}
                                className="font-semibold text-gray-900 hover:text-gray-700 transition-colors underline decoration-2 decoration-gray-300 underline-offset-4"
                            >
                                {isSignUp ? "Sign In" : "Sign Up"}
                            </button>
                        </div>
                    </>
                )}
            </motion.div>
        </main>
    );
}
