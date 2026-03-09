import { PostWrapper } from "@/components/portfolio/post-wrapper"
import { GraduationCap } from "lucide-react"

export function EducationPost() {
  return (
    <PostWrapper
      id="education"
      subreddit="r/education"
      author="u/irwandandka"
      timeAgo="3 years ago"
      title="Academic Background"
      flair="University"
      flairColor="bg-[#ff8717]"
      upvotes={1456}
      comments={63}
    >
      <div className="flex flex-col gap-4">
        {/* University */}
        <div className="rounded border border-border bg-secondary/30 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20">
              <GraduationCap className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-foreground">
                Associate Degree in Informatics Engineering
              </h3>
              <p className="text-sm text-primary">Politeknik Negeri Batam</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                2022 - 2025 | GPA: 3.49 / 4.00
              </p>
            </div>
          </div>
        </div>
      </div>
    </PostWrapper>
  )
}
