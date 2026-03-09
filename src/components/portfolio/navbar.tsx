"use client"

import { Search } from "lucide-react"
import { useState } from "react"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
]

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <header className="fixed top-0 right-0 left-0 z-50 flex h-12 items-center border-b border-border bg-card px-4">
      <div className="flex w-full items-center gap-4">
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
            <span className="text-sm font-bold text-primary-foreground">u/</span>
          </div>
          <span className="hidden text-lg font-bold text-foreground sm:inline">
            {"u/irwandandka"}
          </span>
        </a>

        {/* Search Bar */}
        <div className="mx-auto flex w-full max-w-xl items-center">
          <div className="flex w-full items-center gap-2 rounded-md border border-border bg-secondary px-3 py-1.5 focus-within:border-primary">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search Portfolio"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              aria-label="Search portfolio"
            />
          </div>
        </div>

        {/* Nav Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* User Avatar */}
        <button
          className="flex shrink-0 items-center gap-2 rounded-md border border-border px-2 py-1 transition-colors hover:border-foreground"
          aria-label="User profile"
        >
          <div className="h-6 w-6 rounded bg-primary" />
          <span className="hidden text-xs font-medium text-foreground lg:inline">
            {"u/irwandandka"}
          </span>
        </button>
      </div>
    </header>
  )
}
