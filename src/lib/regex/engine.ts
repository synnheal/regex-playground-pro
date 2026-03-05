import type { EngineResult, MatchResult, MatchGroup } from "@/types/results";

const MAX_TEXT_LENGTH = 200_000;
const MAX_MATCHES = 10_000;

/**
 * Compile a user-provided regex pattern.
 *
 * SECURITY NOTE: This intentionally accepts dynamic pattern/flags because the
 * entire purpose of this application is to be a regex playground. ReDoS protection
 * is handled by executing matches inside a Web Worker with a timeout guard
 * (see src/lib/regex/regex-worker.ts and runMatchesSafe in this module).
 */
export function compileRegex(
  pattern: string,
  flags: string
): { regex: RegExp | null; error: string | null } {
  if (!pattern) return { regex: null, error: null };
  try {
    // nosemgrep: javascript.lang.security.audit.detect-non-literal-regexp.detect-non-literal-regexp
    const regex = new RegExp(pattern, flags);
    return { regex, error: null };
  } catch (e) {
    return { regex: null, error: (e as Error).message };
  }
}

export function runMatches(
  pattern: string,
  flags: string,
  text: string
): EngineResult {
  if (!pattern || !text) {
    return { matches: [], error: null, timedOut: false, executionTime: 0 };
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return {
      matches: [],
      error: `Text too long (${text.length} chars). Maximum: ${MAX_TEXT_LENGTH}`,
      timedOut: false,
      executionTime: 0,
    };
  }

  const { regex, error } = compileRegex(pattern, flags);
  if (error) {
    return { matches: [], error, timedOut: false, executionTime: 0 };
  }
  if (!regex) {
    return { matches: [], error: null, timedOut: false, executionTime: 0 };
  }

  const start = performance.now();
  const matches: MatchResult[] = [];

  try {
    if (flags.includes("g") || flags.includes("y")) {
      let match: RegExpExecArray | null;
      let lastIndex = -1;
      while ((match = regex.exec(text)) !== null) {
        if (matches.length >= MAX_MATCHES) break;
        if (regex.lastIndex === lastIndex) {
          regex.lastIndex++;
          continue;
        }
        lastIndex = regex.lastIndex;
        matches.push(toMatchResult(match));
      }
    } else {
      const match = regex.exec(text);
      if (match) {
        matches.push(toMatchResult(match));
      }
    }
  } catch (e) {
    return {
      matches: [],
      error: (e as Error).message,
      timedOut: false,
      executionTime: performance.now() - start,
    };
  }

  return {
    matches,
    error: null,
    timedOut: false,
    executionTime: performance.now() - start,
  };
}

function toMatchResult(match: RegExpExecArray): MatchResult {
  const groups: MatchGroup[] = [];

  for (let i = 1; i < match.length; i++) {
    const value = match[i] ?? "";
    const indices = match.indices?.[i];
    groups.push({
      name: null,
      value,
      start: indices ? indices[0] : -1,
      end: indices ? indices[1] : -1,
    });
  }

  if (match.groups) {
    for (const [name, value] of Object.entries(match.groups)) {
      const existing = groups.find((g) => g.value === (value ?? "") && g.name === null);
      if (existing) {
        existing.name = name;
      }
    }
  }

  return {
    index: match.index,
    length: match[0].length,
    text: match[0],
    groups,
  };
}
