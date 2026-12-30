"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef } from "react"

export function FadeIn({ children, delay, className }: { children: React.ReactNode; delay?: number; className?: string }) {
    const reduceMotion = useReducedMotion()
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    return (
        <motion.div className={className} ref={ref} initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={reduceMotion ? { duration: 0 } : { duration: 0.55, delay, ease: "easeOut" }}>
            {children}
        </motion.div>
    )
}
