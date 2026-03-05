// Web Worker for safe regex execution with timeout protection.
// This runs in an isolated thread so catastrophic backtracking
// cannot freeze the main UI.

interface WorkerRequest {
  id: number;
  pattern: string;
  flags: string;
  text: string;
}

interface WorkerResponse {
  id: number;
  matches: Array<{
    index: number;
    length: number;
    text: string;
    groups: Array<{
      name: string | null;
      value: string;
      start: number;
      end: number;
    }>;
  }>;
  error: string | null;
  executionTime: number;
}

const MAX_MATCHES = 10_000;

self.onmessage = (e: MessageEvent<WorkerRequest>) => {
  const { id, pattern, flags, text } = e.data;
  const start = performance.now();

  try {
    // nosemgrep: javascript.lang.security.audit.detect-non-literal-regexp.detect-non-literal-regexp
    // Intentional: regex playground — user patterns are the core feature.
    // ReDoS is mitigated by the timeout race in the main thread.
    const regex = new RegExp(pattern, flags);
    const matches: WorkerResponse["matches"] = [];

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
        matches.push(extractMatch(match));
      }
    } else {
      const match = regex.exec(text);
      if (match) {
        matches.push(extractMatch(match));
      }
    }

    const response: WorkerResponse = {
      id,
      matches,
      error: null,
      executionTime: performance.now() - start,
    };
    self.postMessage(response);
  } catch (err) {
    const response: WorkerResponse = {
      id,
      matches: [],
      error: (err as Error).message,
      executionTime: performance.now() - start,
    };
    self.postMessage(response);
  }
};

function extractMatch(match: RegExpExecArray) {
  const groups: WorkerResponse["matches"][0]["groups"] = [];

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
