import type { MatchResult, MatchRange } from "@/types/results";

export function matchesToRanges(matches: MatchResult[]): MatchRange[] {
  return matches.map((match, i) => ({
    from: match.index,
    to: match.index + match.length,
    matchIndex: i,
  }));
}
