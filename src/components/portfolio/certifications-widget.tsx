import { ShieldCheck, ExternalLink } from "lucide-react"

const certifications = [
  {
    name: "BNSP Junior Web Programmer",
    issuer: "BNSP",
    link: null,
  },
  {
    name: "Architecting on AWS",
    issuer: "Dicoding",
    link: "https://www.dicoding.com/certificates/N9ZO2LRYRPG5",
  },
  {
    name: "Node.js Application Developer",
    issuer: "Dicoding",
    link: "https://www.dicoding.com/certificates/RVZKG7L3OXD5",
  },
  {
    name: "Google Cloud Fundamentals",
    issuer: "Coursera",
    link: "https://www.coursera.org/account/accomplishments/verify/GMRGV4GXBGER",
  },
  {
    name: "Cyber Security Fundamentals",
    issuer: "Dicoding",
    link: "https://www.dicoding.com/certificates/MEPJOKV6LZ3V",
  },
  {
    name: "SQL Advanced",
    issuer: "HackerRank",
    link: "https://www.hackerrank.com/certificates/iframe/40262b6477d4",
  },
]

export function CertificationsWidget() {
  return (
    <aside className="rounded border border-border bg-card">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-3 py-2">
        <ShieldCheck className="h-4 w-4 text-primary" />
        <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
          Licenses & Certifications
        </h3>
      </div>

      {/* List */}
      <div className="flex flex-col">
        {certifications.map((cert, index) => {
          const content = (
            <>
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                {index + 1}
              </span>
              <div className="flex-1">
                <p className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  {cert.name}
                  {cert.link && (
                    <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" />
                  )}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {cert.issuer}
                </p>
              </div>
            </>
          )

          const className = `flex items-start gap-3 px-3 py-2.5 transition-colors ${
            cert.link ? "hover:bg-secondary/50 cursor-pointer" : ""
          } ${index < certifications.length - 1 ? "border-b border-border" : ""}`

          return cert.link ? (
            <a
              key={index}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
            >
              {content}
            </a>
          ) : (
            <div key={index} className={className}>
              {content}
            </div>
          )
        })}
      </div>
    </aside>
  )
}
