// import { PostWrapper } from "./post-wrapper"
import { PostWrapper } from "@/components/portfolio/post-wrapper"

const techStack = [
  "TypeScript",
  "Node.js",
  "Express",
  "NestJS",
  "React Native",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "AWS",
  "Git",
  "PHP",
  "Laravel",
  "Grafana",
  "Cloudflare",
  "Redis",
]

export function AboutPost() {
  return (
    <PostWrapper
      id="about"
      subreddit="r/aboutme"
      author="u/irwandandka"
      timeAgo="3 years ago"
      title="Beyond the Code"
      flair="Introduction"
      flairColor="bg-[#0079d3]"
      upvotes={2847}
      comments={142}
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm leading-relaxed text-card-foreground">
          Result-oriented{" "}
          <span className="font-semibold text-primary">
            Technical Professional
          </span>{" "}
          with 3+ years of experience in backend development and system
          infrastructure. Expert in SQL database management, API integration,
          and server maintenance using Alibaba Cloud. Proven track record in
          performing root cause analysis, technical troubleshooting, and
          optimizing system flows to ensure high availability.
        </p>
        <p className="text-sm leading-relaxed text-card-foreground">
          Strong understanding of SDLC, documentation (ERD/Flowcharts), and
          modern backend architectures. Passionate about building reliable,
          scalable systems that power real-world business operations.
        </p>

        {/* Tech Stack */}
        <div className="mt-2 border-t border-border pt-4">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </PostWrapper>
  )
}
