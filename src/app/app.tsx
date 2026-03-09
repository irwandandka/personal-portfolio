import { Navbar } from "@/components/portfolio/navbar"
import { AboutPost } from "@/components/portfolio/about-post"
import { ExperiencePost } from "@/components/portfolio/experience-post"
import { EducationPost } from "@/components/portfolio/education-post"
import { ProjectsPost } from "@/components/portfolio/projects-post"
import { ProfileWidget } from "@/components/portfolio/profile-widget"
import { CertificationsWidget } from "@/components/portfolio/certifications-widget"

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Main Content Area */}
      <div className="mx-auto flex max-w-[1200px] gap-6 px-4 pt-16 pb-8">
        {/* Feed Column */}
        <main className="flex min-w-0 flex-1 flex-col gap-3">
          {/* Sort Bar */}
          <div className="flex items-center gap-2 rounded border border-border bg-card px-4 py-2">
            <span className="text-xs font-bold text-muted-foreground">
              Sort by:
            </span>
            <button className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-foreground">
              Hot
            </button>
            <button className="rounded-full px-3 py-1 text-xs font-bold text-muted-foreground transition-colors hover:bg-secondary">
              New
            </button>
            <button className="rounded-full px-3 py-1 text-xs font-bold text-muted-foreground transition-colors hover:bg-secondary">
              Top
            </button>
          </div>

          <AboutPost />
          <ExperiencePost />
          <EducationPost />
          <ProjectsPost />

          {/* Footer */}
          <footer className="mt-4 py-4 text-center text-xs text-muted-foreground">
            <p>
              {"Built with Next.js & Tailwind CSS"}{" "}
              <span className="text-primary">{"///"}</span>{" "}
              {"Inspired by Reddit"}
            </p>
            <p className="mt-1">{"2026 u/irwandandka. All rights reserved."}</p>
          </footer>
        </main>

        {/* Right Sidebar */}
        <aside className="hidden w-80 shrink-0 flex-col gap-3 lg:flex">
          <ProfileWidget />
          <CertificationsWidget />

          {/* Back to Top */}
          <a
            href="#"
            className="flex items-center justify-center rounded border border-border bg-card py-2 text-xs font-bold text-primary transition-colors hover:bg-secondary"
          >
            Back to Top
          </a>
        </aside>
      </div>
    </div>
  )
}
