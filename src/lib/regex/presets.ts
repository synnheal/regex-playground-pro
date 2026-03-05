import type { Preset } from "@/types/presets";

export const builtinPresets: Preset[] = [
  {
    id: "email",
    nameKey: "presets.email",
    descriptionKey: "presets.emailDesc",
    pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}",
    flags: "g",
    sampleText:
      "Contact us at hello@example.com or support@company.org\nInvalid: @nope, user@, test@.com",
    category: "validation",
    isBuiltin: true,
  },
  {
    id: "date-iso",
    nameKey: "presets.dateISO",
    descriptionKey: "presets.dateISODesc",
    pattern: "\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])",
    flags: "g",
    sampleText:
      "Dates: 2024-01-15, 2023-12-31, 2024-06-30\nInvalid: 2024-13-01, 2024-00-15",
    category: "parsing",
    isBuiltin: true,
  },
  {
    id: "date-fr",
    nameKey: "presets.dateFR",
    descriptionKey: "presets.dateFRDesc",
    pattern: "(?:0[1-9]|[12]\\d|3[01])/(?:0[1-9]|1[0-2])/\\d{4}",
    flags: "g",
    sampleText:
      "Dates: 15/01/2024, 31/12/2023, 30/06/2024\nInvalide: 32/01/2024, 15/13/2024",
    category: "parsing",
    isBuiltin: true,
  },
  {
    id: "url",
    nameKey: "presets.url",
    descriptionKey: "presets.urlDesc",
    pattern: "https?://[\\w.-]+(?:\\.[a-zA-Z]{2,})(?:/[\\w./-]*)*(?:\\?[\\w=&]*)?",
    flags: "g",
    sampleText:
      "Visit https://example.com or http://sub.domain.org/path?q=1&b=2\nNot a URL: ftp://old.protocol",
    category: "validation",
    isBuiltin: true,
  },
  {
    id: "uuid",
    nameKey: "presets.uuid",
    descriptionKey: "presets.uuidDesc",
    pattern: "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    flags: "gi",
    sampleText:
      "IDs: 550e8400-e29b-41d4-a716-446655440000\n6ba7b810-9dad-11d1-80b4-00c04fd430c8\nNot: 12345-abcde",
    category: "validation",
    isBuiltin: true,
  },
  {
    id: "log-line",
    nameKey: "presets.logLine",
    descriptionKey: "presets.logLineDesc",
    pattern:
      "(?<timestamp>\\d{4}-\\d{2}-\\d{2}[T ]\\d{2}:\\d{2}:\\d{2})\\s+\\[(?<level>INFO|WARN|ERROR|DEBUG)\\]\\s+(?<message>.+)",
    flags: "gm",
    sampleText: `2024-01-15T10:30:00 [INFO] Server started on port 3000
2024-01-15T10:30:05 [WARN] Deprecated API called
2024-01-15T10:31:00 [ERROR] Connection refused to database
2024-01-15T10:31:01 [DEBUG] Retrying connection...`,
    category: "extraction",
    isBuiltin: true,
  },
];
