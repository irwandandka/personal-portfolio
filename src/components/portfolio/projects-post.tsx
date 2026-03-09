"use client"

import { useState } from "react"
import { PostWrapper } from "./post-wrapper"
import Image from "next/image"
import {
  ArrowBigUp,
  MessageSquare,
  Share2,
  ExternalLink,
} from "lucide-react"

const projects = [
  {
    name: "Tour Package Mobile App",
    description:
      "A comprehensive mobile solution for booking and managing tour packages with real-time notifications.",
    tags: ["React Native", "Laravel", "PostgreSQL", "Firebase"],
    upvotes: 892,
    comments: 47,
    image: "/images/project-tour-package.jpg",
    type: "Mobile App",
  },
  {
    name: "Katalog Promosi Usaha Nelayan",
    description:
      "A mobile marketplace platform designed to help local fishermen digitize their product catalog and expand market reach.",
    tags: ["Flutter", "Laravel", "MySQL"],
    upvotes: 654,
    comments: 31,
    image: "/images/project-katalog-nelayan.jpg",
    type: "Mobile App",
  },
  {
    name: "Food Order Web App",
    description:
      "A high-performance web-based ordering system featuring a reactive interface for seamless food selection and checkout.",
    tags: ["Laravel", "Livewire", "MySQL"],
    upvotes: 1203,
    comments: 89,
    image: "/images/project-food-order.jpg",
    type: "Web App",
  },
]

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number]
}) {
  const [voted, setVoted] = useState(false)
  const [count, setCount] = useState(project.upvotes)

  function handleVote() {
    if (voted) {
      setCount(project.upvotes)
      setVoted(false)
    } else {
      setCount(project.upvotes + 1)
      setVoted(true)
    }
  }

  return (
    <div className="flex flex-col overflow-hidden rounded border border-border bg-secondary/30 transition-colors hover:border-muted-foreground/50">
      {/* Project Thumbnail */}
      <div className="relative h-40 w-full overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.name} project thumbnail`}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
        {/* Type badge */}
        <span className="absolute top-2 left-2 rounded bg-background/80 px-2 py-0.5 text-[10px] font-bold text-foreground backdrop-blur-sm">
          {project.type}
        </span>
      </div>

      {/* Project Info */}
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-foreground">{project.name}</h3>
          <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" />
        </div>
        <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Tags */}
        <div className="mt-2 flex flex-wrap gap-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Reddit-style footer */}
        <div className="mt-3 flex items-center gap-2 border-t border-border pt-2">
          <button
            onClick={handleVote}
            className={`flex items-center gap-1 text-xs font-bold transition-all duration-200 ${
              voted ? "text-primary scale-105" : "text-muted-foreground"
            }`}
            aria-label="Upvote project"
          >
            <ArrowBigUp
              className={`h-4 w-4 transition-transform duration-200 ${voted ? "scale-110" : ""}`}
              fill={voted ? "currentColor" : "none"}
            />
            {count}
          </button>
          <button className="flex items-center gap-1 text-xs text-muted-foreground">
            <MessageSquare className="h-3.5 w-3.5" />
            {project.comments}
          </button>
          <button className="flex items-center gap-1 text-xs text-muted-foreground">
            <Share2 className="h-3.5 w-3.5" />
            Share
          </button>
        </div>
      </div>
    </div>
  )
}

export function ProjectsPost() {
  return (
    <PostWrapper
      id="projects"
      subreddit="r/projects"
      author="u/irwandandka"
      timeAgo="1 month ago"
      title="Featured Projects"
      flair="Showcase"
      flairColor="bg-primary"
      upvotes={3412}
      comments={234}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </PostWrapper>
  )
}
