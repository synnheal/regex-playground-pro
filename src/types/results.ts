export interface MatchGroup {
  name: string | null;
  value: string;
  start: number;
  end: number;
}

export interface MatchResult {
  index: number;
  length: number;
  text: string;
  groups: MatchGroup[];
}

export interface MatchRange {
  from: number;
  to: number;
  matchIndex: number;
}

export interface EngineResult {
  matches: MatchResult[];
  error: string | null;
  timedOut: boolean;
  executionTime: number;
}
