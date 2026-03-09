import { PostWrapper } from "@/components/portfolio/post-wrapper"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    title: "Senior Backend Developer",
    company: "PT EZB Wisata Indonesia",
    location: "Batam, Indonesia",
    period: "Aug 2022 - Dec 2025",
    contributions: [
      "System Infrastructure & Database Management: Managed and optimized back-end servers and databases for high availability in SaaS solutions.",
      "API Development & Integration: Designed RESTful APIs using Laravel, integrated OneSignal for notifications and Alibaba Cloud OSS for storage.",
      "Technical Problem Solving: Handled end-to-end maintenance, root cause analysis, and production troubleshooting.",
      "System Analysis & Modeling: Translated business needs into workflows, designed architectures for tour & travel management features.",
      "Collaboration: Worked in Agile Scrum environment, collaborated with front-end teams, and mentored junior developers.",
    ],
  },
]

export function ExperiencePost() {
  return (
    <PostWrapper
      id="experience"
      subreddit="r/experience"
      author="u/irwandandka"
      timeAgo="3 months ago"
      title="Professional Journey"
      flair="Career"
      flairColor="bg-[#46d160]"
      upvotes={1923}
      comments={87}
    >
      <div className="flex flex-col gap-6">
        {experiences.map((exp, index) => (
          <div key={index} className="relative flex gap-4">
            {/* Timeline Line */}
            <div className="flex flex-col items-center">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20">
                <Briefcase className="h-4 w-4 text-primary" />
              </div>
              {index < experiences.length - 1 && (
                <div className="mt-1 w-px flex-1 bg-border" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pb-6">
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="text-sm font-bold text-foreground">
                  {exp.title}
                </h3>
                <span className="text-sm text-primary">{"@"} {exp.company}</span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {exp.period}
                {exp.location && (
                  <span className="ml-2">{"// "}{exp.location}</span>
                )}
              </p>
              <ul className="mt-2 flex flex-col gap-1.5">
                {exp.contributions.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-card-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </PostWrapper>
  )
}
