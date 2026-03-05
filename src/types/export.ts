export type ExportLanguage = "javascript" | "typescript" | "python" | "go";

export interface ExportSnippet {
  language: ExportLanguage;
  label: string;
  extension: string;
  code: string;
}
