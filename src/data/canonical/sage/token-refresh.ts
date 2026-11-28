import { refreshSageToken } from "./auth";
import {
  readSageTokens,
  saveSageTokens,
} from "./token-store";

export async function refreshAndSaveSageTokens() {
  const savedTokens = await readSageTokens();

  if (!savedTokens) {
    throw new Error(
      "No Sage tokens found. Please login first."
    );
  }

  const newTokens = await refreshSageToken(
    savedTokens.refresh_token
  );

  await saveSageTokens(newTokens);

  console.log("Sage tokens refreshed successfully!");

  return newTokens;
}