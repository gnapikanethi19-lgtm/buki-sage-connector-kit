
import { refreshAndSaveSageTokens } from "./token-refresh";

async function main() {
  try {
    
    await refreshAndSaveSageTokens();
    console.log("Sage token refresh completed.");
  } catch (error) {
    console.error("Sage token refresh failed:", error);
    process.exitCode = 1;
  }
}

main();
