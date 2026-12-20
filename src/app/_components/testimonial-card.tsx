import Link from "next/link";
import type { TestimonialItem } from "@/types/portfolio";
import { ArrowUpRightIcon } from "./icons";

interface TestimonialCardProps {
  testimonial: TestimonialItem;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col justify-between border-t border-border pt-6">
      <blockquote className="font-display text-xl leading-relaxed text-foreground sm:text-[1.4rem]">
        “{testimonial.quote}”
      </blockquote>

      <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-border/70 pt-4">
        <div>
          <p className="text-sm font-medium text-foreground">
            {testimonial.author}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {testimonial.role}, {testimonial.organization}
          </p>
        </div>

        <Link
          href={`/karya/${testimonial.projectSlug}`}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent transition-opacity hover:opacity-75"
        >
          <span className="hidden sm:inline">{testimonial.projectTitle}</span>
          <span className="sm:hidden">Studi Kasus</span>
          <ArrowUpRightIcon width={14} height={14} />
        </Link>
      </figcaption>
    </figure>
  );
}
