import { CheckCircle2, Circle, CircleDashed, ExternalLink } from "lucide-react";
import { certifications, type CertificationStatus } from "@/content/profile";
import SectionHeading from "@/components/ui/SectionHeading";

const statusMeta: Record<CertificationStatus, { label: string; className: string; Icon: typeof Circle }> = {
  planned: { label: "Planned", className: "border-line bg-cloud text-muted", Icon: CircleDashed },
  "in-progress": { label: "Currently Learning", className: "border-navy-600/30 bg-navy-600/5 text-navy-700", Icon: Circle },
  completed: { label: "Completed", className: "border-emerald-700/25 bg-emerald-50 text-emerald-800", Icon: CheckCircle2 },
};

export default function Learning() {
  const anyCompleted = certifications.some((c) => c.status === "completed");

  return (
    <section id="learning" aria-labelledby="learning-title" className="section bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading
            id="learning-title"
            eyebrow="Certifications & Learning"
            title="Continuing to build industry skills."
            intro="Professional certifications I am working towards to complement my academic training in marketing, analytics and customer management."
          />
          <p data-reveal className="mt-8 text-sm text-muted">
            Status is shown honestly and will be updated as each certification is completed.
          </p>
        </div>

        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
            {anyCompleted ? "Certifications" : "Currently Learning / Planned Certifications"}
          </p>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {certifications.map((c) => {
              const { label, className, Icon } = statusMeta[c.status];
              return (
                <li key={c.name} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-serif text-xl">{c.name}</h3>
                    <p className="mt-1 text-sm text-muted">{c.provider}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {c.status === "completed" && c.credentialUrl && (
                      <a
                        href={c.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-navy-700 underline-offset-4 hover:underline"
                      >
                        View credential
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    )}
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${className}`}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      {label}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
