import { projects } from "@/data/projects";
import ProjectDetailClient from "./project-detail-client";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
    params: Promise<{ slug: string }>;
};

// Only the slugs below exist; anything else is a real 404.
export const dynamicParams = false;

// Generate static params for all project slugs
export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

// Generate dynamic metadata for each project page
export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    if (!project) {
        return { title: "Project Not Found — Brandon Lim" };
    }
    const title = `${project.title} — Brandon Lim`;
    const cover = project.images?.[0];
    return {
        title,
        description: project.description,
        openGraph: {
            title,
            description: project.description,
            type: "article",
            ...(cover && { images: [{ url: cover.src, alt: cover.alt }] }),
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: project.description,
            ...(cover && { images: [cover.src] }),
        },
    };
}

export default async function ProjectPage({ params }: PageProps) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    const projectIndex = projects.findIndex((p) => p.slug === slug);

    if (!project) notFound();

    const nextProject = projects[(projectIndex + 1) % projects.length];
    const prevProject =
        projects[(projectIndex - 1 + projects.length) % projects.length];

    return (
        <ProjectDetailClient
            project={project}
            nextProject={nextProject}
            prevProject={prevProject}
            position={projectIndex + 1}
            total={projects.length}
        />
    );
}
