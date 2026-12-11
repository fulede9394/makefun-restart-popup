// Publishes the honest restart-popup line for the entry file.
import fs from "node:fs";
import path from "node:path";

const popupConfig = {
  outputPath: process.env.MAKEFUN_OUTPUT_DIR
    ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`
    : "/output/entry.txt",
  characterLimit: 199,
  popup:
    "Restart required in 10 minutes: yes, right when those 40 tabs finally made sense. Click 'Remind me tomorrow' all you like — I'll be back at 3 a.m., and the update is one emoji.",
};

function validate(candidate: string, limit: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must stay on one line");
  }
  if ([...trimmed].length > limit) {
    throw new Error(`entry exceeds ${limit} characters`);
  }
  return trimmed;
}

function publish(): void {
  const text = validate(popupConfig.popup, popupConfig.characterLimit);
  fs.mkdirSync(path.dirname(popupConfig.outputPath), { recursive: true });
  fs.writeFileSync(popupConfig.outputPath, `${text}\n`, "utf8");
}

publish();
