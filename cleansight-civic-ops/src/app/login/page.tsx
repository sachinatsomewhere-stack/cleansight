"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MdEmail, MdLock, MdArrowForward } from "react-icons/md";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {

    e.preventDefault();
    setLoading(true);
    setError("");

    // Simple citizen login
    if (email === "user@gmail.com" && password === "123456") {
      router.push("/citizen");
    } else {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (

    <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full"/>
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-yellow-500/10 blur-[140px] rounded-full"/>

      <motion.div
        initial={{opacity:0,y:20}}
        animate={{opacity:1,y:0}}
        transition={{duration:0.6}}
        className="w-full max-w-md glass gold-border p-10 rounded-3xl shadow-xl"
      >

        {/* Logo */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-extrabold liquid-gold-text">
            CleanSight
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Citizen Login Portal
          </p>

        </div>

        {error && (

          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-sm mb-4 text-center">
            {error}
          </div>

        )}

        <form onSubmit={handleLogin} className="space-y-4">

          {/* Email */}
          <div className="relative">

            <MdEmail className="absolute left-3 top-4 text-gray-400 text-lg"/>

            <input
              type="email"
              placeholder="Email address"
              required
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-black/40 border border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-yellow-500"
            />

          </div>

          {/* Password */}
          <div className="relative">

            <MdLock className="absolute left-3 top-4 text-gray-400 text-lg"/>

            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-black/40 border border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-yellow-500"
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black py-3 rounded-xl font-semibold transition gold-glow"
          >

            {loading ? "Processing..." : "Sign In"}

            <MdArrowForward className="text-lg"/>

          </button>

        </form>

      </motion.div>

    </main>

  );

}
