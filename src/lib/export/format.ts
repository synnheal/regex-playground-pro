export function escapeForJSLiteral(pattern: string): string {
  // If pattern contains unescaped forward slashes, escape them
  return pattern.replace(/(?<!\\)\//g, "\\/");
}

export function escapeForPythonRaw(pattern: string): string {
  // Python raw strings can't end with an odd number of backslashes
  if (/(?:^|[^\\])(?:\\\\)*\\$/.test(pattern)) {
    return pattern.slice(0, -1) + "\\\\";
  }
  return pattern;
}

export function escapeForGoString(pattern: string): string {
  // Go uses backtick raw strings; if pattern contains backtick, use double-quoted
  if (pattern.includes("`")) {
    return `"${pattern.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
  }
  return "`" + pattern + "`";
}
