"use client"

import { useState } from "react"
import {
  ArrowBigUp,
  ArrowBigDown,
  MessageSquare,
  Share2,
  Bookmark,
  MoreHorizontal,
} from "lucide-react"

interface PostWrapperProps {
  id: string
  subreddit: string
  author: string
  timeAgo: string
  title: string
  flair?: string
  flairColor?: string
  upvotes: number
  comments: number
  children: React.ReactNode
}

export function PostWrapper({
  id,
  subreddit,
  author,
  timeAgo,
  title,
  flair,
  flairColor = "bg-primary",
  upvotes,
  comments,
  children,
}: PostWrapperProps) {
  const [voteCount, setVoteCount] = useState(upvotes)
  const [voteState, setVoteState] = useState<"up" | "down" | null>(null)
  const [saved, setSaved] = useState(false)

  function handleUpvote() {
    if (voteState === "up") {
      setVoteCount(upvotes)
      setVoteState(null)
    } else {
      setVoteCount(upvotes + 1)
      setVoteState("up")
    }
  }

  function handleDownvote() {
    if (voteState === "down") {
      setVoteCount(upvotes)
      setVoteState(null)
    } else {
      setVoteCount(upvotes - 1)
      setVoteState("down")
    }
  }

  return (
    <article
      id={id}
      className="flex rounded border border-border bg-card transition-colors hover:border-muted-foreground/50"
    >
      {/* Vote Column */}
      <div className="flex w-10 shrink-0 flex-col items-center gap-1 rounded-l bg-secondary/50 py-2">
        <button
          onClick={handleUpvote}
          className={`rounded p-0.5 transition-all duration-200 hover:bg-accent active:scale-125 ${
            voteState === "up" ? "text-primary" : "text-muted-foreground"
          }`}
          aria-label="Upvote"
        >
          <ArrowBigUp
            className={`h-6 w-6 transition-transform duration-200 ${voteState === "up" ? "scale-110" : ""}`}
            fill={voteState === "up" ? "currentColor" : "none"}
          />
        </button>
        <span
          className={`text-xs font-bold transition-all duration-200 ${
            voteState === "up"
              ? "text-primary scale-110"
              : voteState === "down"
                ? "text-[#7193ff] scale-110"
                : "text-foreground"
          }`}
        >
          {voteCount >= 1000
            ? `${(voteCount / 1000).toFixed(1)}k`
            : voteCount}
        </span>
        <button
          onClick={handleDownvote}
          className={`rounded p-0.5 transition-all duration-200 hover:bg-accent active:scale-125 ${
            voteState === "down" ? "text-[#7193ff]" : "text-muted-foreground"
          }`}
          aria-label="Downvote"
        >
          <ArrowBigDown
            className={`h-6 w-6 transition-transform duration-200 ${voteState === "down" ? "scale-110" : ""}`}
            fill={voteState === "down" ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Post Content */}
      <div className="flex min-w-0 flex-1 flex-col p-2">
        {/* Post Header */}
        <div className="flex flex-wrap items-center gap-1 text-xs">
          <span className="font-bold text-foreground">{subreddit}</span>
          <span className="text-muted-foreground">{"·"}</span>
          <span className="text-muted-foreground">
            {"Posted by "}
            <span className="hover:underline">{author}</span>
          </span>
          <span className="text-muted-foreground">{timeAgo}</span>
        </div>

        {/* Post Title + Flair */}
        <div className="mt-1 flex flex-wrap items-center gap-2">
          {flair && (
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium text-primary-foreground ${flairColor}`}
            >
              {flair}
            </span>
          )}
          <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        </div>

        {/* Post Body */}
        <div className="mt-2">{children}</div>

        {/* Post Footer Actions */}
        <div className="mt-3 flex items-center gap-1">
          <button className="flex items-center gap-1 rounded px-2 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:bg-secondary">
            <MessageSquare className="h-4 w-4" />
            <span>{comments} Comments</span>
          </button>
          <button className="flex items-center gap-1 rounded px-2 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:bg-secondary">
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>
          <button
            onClick={() => setSaved(!saved)}
            className={`flex items-center gap-1 rounded px-2 py-1.5 text-xs font-bold transition-colors hover:bg-secondary ${
              saved ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={saved ? "currentColor" : "none"}
            />
            <span>{saved ? "Saved" : "Save"}</span>
          </button>
          <button className="flex items-center gap-1 rounded px-2 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:bg-secondary">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  )
}
