import { Cake, MapPin, Calendar, Mail, Github, Linkedin } from "lucide-react"

export function ProfileWidget() {
  return (
    <aside className="overflow-hidden rounded border border-border bg-card">
      {/* Banner */}
      <div className="h-20 bg-primary" />

      {/* Avatar overlapping banner */}
      <div className="px-3">
        <div className="-mt-6 flex items-end gap-2">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-card bg-secondary">
            <span className="text-xl font-bold text-foreground">IA</span>
          </div>
        </div>

        {/* Username */}
        <div className="mt-2">
          <h3 className="text-base font-bold text-foreground">
            {"u/irwandandka"}
          </h3>
          <p className="text-xs text-muted-foreground">Software Engineer</p>
        </div>

        {/* About snippet */}
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Result-oriented Technical Professional with 3+ years in backend
          development and system infrastructure. Expert in SQL, API integration,
          and cloud services.
        </p>

        {/* Stats */}
        <div className="mt-3 flex gap-4 border-t border-border pt-3">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-foreground">3+</span>
            <span className="text-[10px] text-muted-foreground">
              Years Exp.
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-foreground">20+</span>
            <span className="text-[10px] text-muted-foreground">Projects</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-foreground">15+</span>
            <span className="text-[10px] text-muted-foreground">
              Technologies
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Cake className="h-3.5 w-3.5" />
            <span>Cake Day: 3+ Years of Engineering</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            <span>Batam, Indonesia</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            <span>Joined the industry in 2022</span>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-3 flex flex-col gap-2 border-t border-border py-3">
          <a
            href="mailto:irwndandka@gmail.com"
            className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail className="h-3.5 w-3.5" />
            irwndandka@gmail.com
          </a>
          <a
            href="https://github.com/irwandandka"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <Github className="h-3.5 w-3.5" />
            github.com/irwandandka
          </a>
          <a
            href="https://www.linkedin.com/in/irwanda-andika-putra-4911871ba/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <Linkedin className="h-3.5 w-3.5" />
            linkedin.com/in/irwanda-andika-putra
          </a>
        </div>
      </div>
    </aside>
  )
}
