"use client";

import { useEffect, useState } from "react";
import { app, auth } from "@/lib/firebase";

export function FirebaseClientProvider({ children }: { children: React.ReactNode }) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        // Initialize or check Firebase auth state if needed here
    }, []);

    if (!isMounted) return null;

    return <>{children}</>;
}
