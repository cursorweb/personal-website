import BlurBackground from "@/components/BlurBackground";

import { FaArrowRight } from "react-icons/fa";

import { serif } from "../fonts";
import Link from "next/link";
import clsx from "clsx";
import { Card } from "@/components/Card";
import { getBlogs } from "@/lib/posts";


export function Overview() {
    return (
        <section className="min-h-screen p-10 relative">
            <BlurBackground colors={["bg-red-500/80", "bg-amber-300/80"]} />
            {/* projects + about */}
            <div className="hidden md:flex gap-5 items-start">
                <div className="flex flex-1 flex-col gap-5">
                    <AboutSection />
                    <BlogSection />
                </div>
                <div className="flex flex-1 flex-col gap-5">
                    <ProjectSection />
                    <ToolSection />
                </div>
            </div>

            {/* on smaller screens there is a different layout! */}
            <div className="flex flex-col gap-5 md:hidden items-start">
                <AboutSection />
                <ProjectSection />
                <BlogSection />
                <ToolSection />
            </div>
        </section>
    );
}

function SectionCard({ title, href, children }: { title: string, href?: string } & React.PropsWithChildren) {
    return (
        <Card className="w-full">
            <h1 className={`${serif.className} text-2xl font-bold`}>{title}</h1>
            {children}
            {href ? <Link href={href} className={clsx(
                "group inline-block",
                "text-blue-600 hover:text-blue-800 dark:text-blue-500 dark:hover:text-blue-500",
                "rounded p-2 border border-black/10 dark:border-white/10",
                "transition",
                "hover:bg-gray-300/80 dark:hover:bg-gray-300/20"
            )}>
                See more
                <span className="mx-1 group-hover:pl-1.5 transition-all">
                    <FaArrowRight className="inline" />
                </span>
            </Link> : ""}
        </Card>
    );
}

function AboutSection() {
    return (
        <SectionCard title="About">
            <p className="my-5 overflow-hidden">
                <img src="/assets/portrait.jpg" className="float-left mr-5 relative block" width={100} />
                Hey! My name is Junhao Zhang, but you can call me Jerry. I am studying Math and Computer Science at the University of Illinois, Urbana-Champaign.
                I also have a second major in Spanish, and I plan to study abroad.
                My interests include game development, web development, AI, and programming language design.
                Feel free to reach out! <Link href="/contact" className="link">Contact me</Link>.
            </p>
        </SectionCard>
    );
}

function ProjectSection() {
    return (
        <SectionCard title="Projects" href="/projects">
            <div className="my-5 flex flex-col gap-3">
                <ProjectCard title="Ray Tracer" img="/assets/rtcs128.png" defaultColor="#ceddff">
                    I led a team of three over the course of half a semester to create a
                    multi-threaded ray tracer written fully in Rust for CS 128 Honors.
                </ProjectCard>
                <ProjectCard title="Europa Lang" img="/assets/europalang.png" defaultColor="#0e1525">
                    An interpreted programming language written in Rust. It's grown to have over 20 stars on its GitHub repository,
                    with multiple developers contributing to the project.
                </ProjectCard>
            </div>
        </SectionCard>
    );
}

function ProjectCard({ img = "https://placehold.co/300x200", defaultColor, title, children }: { img?: string, title: string, defaultColor: string } & React.PropsWithChildren) {
    return (
        <div className="
            inline-flex flex-col lg:flex-row
            overflow-hidden
            rounded-xl border border-black/20
            bg-sky-100/30 dark:bg-sky-200/10
            shadow">
            {/* <img src={img} alt={title} /> */}
            <div className="h-50 lg:h-auto lg:w-[40%]" style={{
                background: `url(${img}) no-repeat center / auto 100%, ${defaultColor}`,
            }}></div>
            <div className="lg:w-[60%] p-5 overflow-auto">
                <h1 className="text-shadow-2xs font-bold text-lg">{title}</h1>
                <p className="dark:text-gray-300">{children}</p>
            </div>
        </div>
    );
}

function BlogSection() {
    const { bio, title, url } = getBlogs()[0];
    return (
        <SectionCard title="Blog" href="/blog">
            <p className="my-5">I have a blog where I write about my coding experiences and any new ideas I have. Check out the latest blog post.</p>
            <h1 className="text-lg font-bold">{title}</h1>
            <p className="mb-5">{bio} <Link href={`/blog/${url}`} className="link">Read more</Link>.</p>
        </SectionCard>
    );
}

function ToolSection() {
    return (
        <SectionCard title="Tools" href="/tools">
            <p className="mt-5">I have some useful tools that I use all the time in development.</p>
            <p className="mb-5">Try out the <Link href="/tools/keys" className="link">keyboard event tool</Link> and the <Link href="/tools/colorpicker" className="link">colorpicker</Link>.</p>
        </SectionCard>
    );
}