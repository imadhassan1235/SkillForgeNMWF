import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Program } from "@/data/programs";

type ProgramCardsProps = {
  programs: Program[];
  compact?: boolean;
};

export function ProgramCards({ programs, compact = false }: ProgramCardsProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {programs.map((program) => (
        <Card key={program.slug} className="flex h-full flex-col p-6 sm:p-7">
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-accent">{program.name}</p>
            <p className="mt-5 text-3xl font-semibold tracking-tight text-foreground">{program.price}</p>
            <p className="mt-1 text-base text-muted">{program.billing} · {program.duration}</p>
            {program.total && <p className="mt-2 text-sm font-medium text-foreground">{program.total}</p>}
            <div className="mt-5 space-y-4 text-base leading-7">
              <div>
                <p className="font-semibold text-foreground">Suitable for</p>
                <p className="text-muted">{program.suitableFor}</p>
              </div>
              {!compact && (
                <>
                  <div>
                    <p className="font-semibold text-foreground">Training</p>
                    <p className="text-muted">{program.training}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Guidance</p>
                    <p className="text-muted">{program.guidance}</p>
                  </div>
                </>
              )}
            </div>
            <ul className="mt-5 space-y-3 border-t border-border pt-5">
              {program.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-base leading-6 text-foreground">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-auto">
            {program.extension && <p className="mt-5 border-t border-border pt-5 text-sm leading-6 text-muted">{program.extension}</p>}
            <ButtonLink href={`/apply?program=${program.slug}`} variant="outline" className="mt-5 w-full">
              Apply for this program <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
        </Card>
      ))}
    </div>
  );
}
