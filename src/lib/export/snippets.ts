import type { ExportLanguage, ExportSnippet } from "@/types/export";
import { escapeForJSLiteral, escapeForPythonRaw, escapeForGoString } from "./format";

function jsFlags(flags: string): string {
  return flags || "";
}

function pyFlags(flags: string): string {
  const mapping: Record<string, string> = {
    i: "re.IGNORECASE",
    m: "re.MULTILINE",
    s: "re.DOTALL",
  };
  const pyFlags = flags
    .split("")
    .filter((f) => f !== "g" && f in mapping)
    .map((f) => mapping[f]);
  return pyFlags.length > 0 ? ", " + pyFlags.join(" | ") : "";
}

function goFlags(flags: string): string {
  let prefix = "";
  if (flags.includes("i")) prefix += "(?i)";
  if (flags.includes("m")) prefix += "(?m)";
  if (flags.includes("s")) prefix += "(?s)";
  return prefix;
}

export function generateSnippet(
  language: ExportLanguage,
  pattern: string,
  flags: string,
  text: string
): ExportSnippet {
  const sampleText = text.length > 100 ? text.slice(0, 100) + "..." : text;
  const escapedText = sampleText.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");

  switch (language) {
    case "javascript": {
      const escaped = escapeForJSLiteral(pattern);
      return {
        language: "javascript",
        label: "JavaScript",
        extension: "js",
        code: `const regex = /${escaped}/${jsFlags(flags)};
const text = "${escapedText}";

const matches = [...text.matchAll(regex)];
console.log(\`Found \${matches.length} match(es)\`);

for (const match of matches) {
  console.log(\`Match: "\${match[0]}" at index \${match.index}\`);
  if (match.groups) {
    console.log("Groups:", match.groups);
  }
}`,
      };
    }

    case "typescript": {
      const escaped = escapeForJSLiteral(pattern);
      return {
        language: "typescript",
        label: "TypeScript",
        extension: "ts",
        code: `const regex: RegExp = /${escaped}/${jsFlags(flags)};
const text: string = "${escapedText}";

const matches: RegExpMatchArray[] = [...text.matchAll(regex)];
console.log(\`Found \${matches.length} match(es)\`);

for (const match of matches) {
  console.log(\`Match: "\${match[0]}" at index \${match.index}\`);
  if (match.groups) {
    console.log("Groups:", match.groups);
  }
}`,
      };
    }

    case "python": {
      const escaped = escapeForPythonRaw(pattern);
      return {
        language: "python",
        label: "Python",
        extension: "py",
        code: `import re

pattern = r"${escaped}"
text = "${escapedText}"

matches = list(re.finditer(pattern, text${pyFlags(flags)}))
print(f"Found {len(matches)} match(es)")

for match in matches:
    print(f'Match: "{match.group()}" at index {match.start()}')
    if match.groupdict():
        print("Groups:", match.groupdict())`,
      };
    }

    case "go": {
      const prefix = goFlags(flags);
      const escaped = escapeForGoString(prefix + pattern);
      return {
        language: "go",
        label: "Go",
        extension: "go",
        code: `package main

import (
\t"fmt"
\t"regexp"
)

func main() {
\tre := regexp.MustCompile(${escaped})
\ttext := "${escapedText}"

\tmatches := re.FindAllStringSubmatchIndex(text, -1)
\tfmt.Printf("Found %d match(es)\\n", len(matches))

\tfor _, match := range matches {
\t\tfmt.Printf("Match: %q at index %d\\n", text[match[0]:match[1]], match[0])
\t}
}`,
      };
    }
  }
}
