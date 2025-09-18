"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LogoLoader from "./LogoLoader";

export default function RouteEffect({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isAnimating, setIsAnimating] = useState(true);

    useEffect(() => {
        setIsAnimating(true);
        const timer = setTimeout(() => setIsAnimating(false), 1500);
        return () => clearTimeout(timer);
    }, [pathname]);

    return (
        <>
      
            <AnimatePresence mode="wait">
                {isAnimating && (
                    <motion.div
                        key={pathname + "-transition"}
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{
                            scale: 20,
                            opacity: 0,
                        }}
                        exit={{
                            scale: 20,
                            opacity: 0,
                        }}
                        transition={{
                            duration: 2,
                            ease: "easeInOut",
                        }}
                        className="fixed top-0 left-0 w-full h-screen z-50 flex justify-center items-center"
                    >
                        <motion.div
                            className="flex items-center gap-4"
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 1 }}
                        >
                            <motion.div
                                whileHover={{ scale: 1.3, rotate: 360 }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                            </motion.div>
                            <motion.span
                                className=" flex bg-gradient-to-r from-ink-500 via-ink to-ink-950 bg-clip-text text-transparent text-[40px] font-semibold "
                                initial={{ opacity: 1 }}
                                animate={{ opacity: 1 }}
                            >
                                  <LogoLoader/>
                                Clouser
                            </motion.span>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!isAnimating && (
                <div className="relative z-0">{children}</div>
            )}
        </>
    );
}