import { hardnessScore } from "@app-template/text-analysis";
import { clsx } from "clsx";
import { m } from "@/paraglide/messages.js";

interface Props {
  difficulty: number;
  isHard: boolean;
}

function hardnessToneClass({ score }: { score: number }): string {
  if (score >= 8) {
    return "bg-app-red-soft text-app-red";
  }
  if (score >= 5) {
    return "bg-app-warning-soft text-app-warning";
  }
  return "bg-app-surface-muted text-app-text-muted";
}

export function DifficultyScore({ difficulty, isHard }: Props) {
  const score = hardnessScore({ difficulty, isHard });
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums",
        hardnessToneClass({ score }),
      )}
      title={m.difficulty_score_label({ score })}
      aria-label={m.difficulty_score_label({ score })}
    >
      {score}
      <span className="text-[0.625rem] font-medium opacity-70">/10</span>
    </span>
  );
}
