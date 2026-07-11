import fs from "node:fs";
import path from "node:path";

const PROMPTS_DIR = path.join(process.cwd(), "prompts");

/**
 * Load a prompts/*.md file and split it into { system, template }.
 *
 * Expects a '## System' section followed by a '## Task Template' section.
 * Everything between them — including any intermediate '##' subsections,
 * like scoring.md's '## Rubric' — is part of the system prompt. A naive
 * "stop at the next ##" match would silently drop those subsections instead
 * of sending them to the model (this exact bug once caused the scoring
 * rubric weights to never reach the model in the original implementation).
 */
export function loadPrompt(filename: string): { system: string; template: string } {
  const text = fs.readFileSync(path.join(PROMPTS_DIR, filename), "utf-8");

  const systemMatch = text.match(/## System\s*\n([\s\S]*?)\n## Task Template/);
  const templateMatch = text.match(/## Task Template\s*\n([\s\S]*)/);

  const system = systemMatch ? systemMatch[1].trim() : "";
  const template = templateMatch ? templateMatch[1].trim() : text;

  return { system, template };
}

/** Fill {{var}} placeholders in a prompt template with the given values. */
export function render(template: string, vars: Record<string, string>): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.split(`{{${key}}}`).join(value);
  }
  return result;
}
