export interface Preset {
  id: string;
  nameKey: string;
  descriptionKey: string;
  pattern: string;
  flags: string;
  sampleText: string;
  category: "validation" | "parsing" | "extraction";
  isBuiltin: boolean;
}

export interface UserPreset extends Omit<Preset, "nameKey" | "descriptionKey" | "isBuiltin"> {
  name: string;
  description: string;
  isBuiltin: false;
}
