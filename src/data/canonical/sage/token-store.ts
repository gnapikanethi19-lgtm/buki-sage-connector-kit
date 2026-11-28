
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import type { SageTokenResponse } from "./auth";

const DATA_FOLDER = path.join(process.cwd(), ".data");
const TOKEN_FILE = path.join(DATA_FOLDER, "sage-tokens.json");

export async function saveSageTokens(
  tokens: SageTokenResponse
): Promise<void> {
  await mkdir(DATA_FOLDER, { recursive: true });

  await writeFile(
    TOKEN_FILE,
    JSON.stringify(
      {
        ...tokens,
        saved_at: new Date().toISOString(),
      },
      null,
      2
    ),
    { encoding: "utf8", mode: 0o600 }
  );
}

export async function readSageTokens(): Promise<
  (SageTokenResponse & { saved_at: string }) | null
> {
  try {
    const content = await readFile(TOKEN_FILE, "utf8");
    return JSON.parse(content) as SageTokenResponse & {
      saved_at: string;
    };
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return null;
    }

    throw error;
  }
}
