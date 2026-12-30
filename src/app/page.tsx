import { Container } from "@/components/container"
import { FadeIn } from "@/components/fade-in"
import { AboutSection, SocialLinks } from "@/components/sections/about-section"
import { FooterSection } from "@/components/sections/footer-section"
import { HandsHero } from "@/components/sections/hands-hero"
import { ProjectSection } from "@/components/sections/project-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
    alternates: {
        canonical: "/",
    },
}

export default async function IndexPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": "https://ahsmus.com/#person",
                name: "Marius Ahsmus",
                url: "https://ahsmus.com",
                jobTitle: "Software Engineer",
                sameAs: ["https://github.com/mvriu5", "https://x.com/mvriu5"],
            },
            {
                "@type": "WebSite",
                "@id": "https://ahsmus.com/#website",
                url: "https://ahsmus.com",
                name: "Marius Ahsmus",
                inLanguage: "de-DE",
            },
        ],
    }

    return (
        <Container jsonLd={jsonLd} mainClassName="pt-8 motion-safe:min-h-[calc(100dvh+260px)]">
            <FadeIn>
                <AboutSection />
            </FadeIn>
            <FadeIn delay={0.22} className="grid grow-[3] items-center">
                <HandsHero />
            </FadeIn>
            <FadeIn delay={0.44}>
                <h2 className="mx-8 mb-3 font-neuton text-xl tracking-wide text-white">Projects</h2>
                <ProjectSection />
            </FadeIn>
            <FadeIn delay={0.6}>
                <SocialLinks />
            </FadeIn>
            <FadeIn delay={0.72} className="grid grow items-end">
                <FooterSection />
            </FadeIn>
        </Container>
    )
}
