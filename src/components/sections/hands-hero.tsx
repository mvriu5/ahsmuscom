"use client"

import { motion, useScroll, useSpring, useTransform } from "motion/react"

export function HandsHero() {
    const { scrollY } = useScroll()
    const target = useTransform(scrollY, [0, 210], [0, 1])
    const progress = useSpring(target, { stiffness: 150, damping: 25 })
    const left = useTransform(progress, [0, 1], ["-14%", "0.3%"])
    const right = useTransform(progress, [0, 1], ["14%", "-0.3%"])

    return (
        <div aria-hidden="true" className="mx-4 flex overflow-hidden select-none sm:mx-0 [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]">
            <motion.img src="/human.svg" alt="" width={480} height={306} draggable={false}
                className="w-1/2 motion-reduce:transform-none!" style={{ x: left }} />
            <motion.img src="/robot.svg" alt="" width={480} height={306} draggable={false}
                className="w-1/2 motion-reduce:transform-none!" style={{ x: right }} />
        </div>
    )
}
