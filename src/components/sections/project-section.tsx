"use client"

import type { PointerEvent } from "react"
import styles from "./project-section.module.css"

const projects = [
    {
        name: "Agentix", description: "AI canvas", href: "https://agentix.ahsmus.com",
        icon: <path className={styles.star} d="M12 2C13.5 9 15 10.5 22 12C15 13.5 13.5 15 12 22C10.5 15 9 13.5 2 12C9 10.5 10.5 9 12 2Z"/>,
    },
    {
        name: "Groovify", description: "Spotify player", href: "https://groovify.ahsmus.com",
        icon: <g className={styles.bars}><path d="M4 9v6"/><path d="M9 4v16"/><path d="M14 7v10"/><path d="M19 5v14"/></g>,
    },
    {
        name: "Hatch", description: "Container engine", href: "https://hatch.ahsmus.com",
        icon: <>
            <path d="M3 7l9-5 9 5-9 5ZM3 7v10l9 5 9-5V7M12 12v10"/>
            <path className={styles.lid} d="M3 7l9-5 9 5-9 5Z"/>
        </>,
    },
    {
        name: "Diffy", description: "GitHub dashboard", href: "https://diffy.ahsmus.com",
        icon: <>
            <circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/>
            <path d="M6 8v8"/><path className={styles.branch} pathLength="1" d="M18 8c0 8-12 2-12 8"/>
        </>,
    },
]

function followPointer(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse") return
    const row = event.currentTarget
    const bounds = row.getBoundingClientRect()
    row.style.setProperty("--x", ((event.clientX - bounds.left) / bounds.width - .5) * 26 + "px")
    row.style.setProperty("--y", (event.clientY - bounds.top - bounds.height / 2) * .45 + "px")
}

export function ProjectSection() {
    return (
        <ul aria-label="Projects" className="mx-8 font-neuton tracking-wide divide-y divide-white/10 border-y border-white/10">
            {projects.map(({ name, description, href, icon }) => (
                <li key={name}>
                    <a
                        className={styles.row}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerMove={followPointer}
                    >
                        <svg className="overflow-visible" aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            {icon}
                        </svg>
                        <span className="text-lg">{name}</span>
                        <span className="ml-auto text-sm tracking-normal text-gray-400">{description}</span>
                        <svg className={styles.arrow} aria-hidden="true" width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M4 16 16 4M5 4h11v11"/>
                        </svg>
                        <span aria-hidden="true" className={styles.preview}>
                            {name === "Hatch" ? (
                                <>
                                    <img src="/projects/hatch.svg" alt="" />
                                    <code>$ hatch run -d --name web nginx<br/>$ hatch ps</code>
                                </>
                            ) : (
                                <img src={`/projects/${name.toLowerCase()}.webp`} alt="" />
                            )}
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    )
}
