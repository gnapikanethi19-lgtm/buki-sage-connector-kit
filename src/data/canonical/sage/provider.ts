
import "dotenv/config";

import type { FinanceProvider } from "../providers/types";
import type {
  LedgerAccount,
  Party,
  Invoice,
  BankTransaction,
} from "../types";

import { SageClient } from "./client";
import { normalizeLedgerAccounts } from "./normalize";
import { readSageTokens, saveSageTokens } from "./token-store";
import { refreshSageToken } from "./auth";
import type { SageTokenResponse } from "./auth";
import type { SageLedgerAccount } from "./raw/types";

async function getSageClient(): Promise<SageClient> {
  const businessId = process.env.SAGE_BUSINESS_ID;

  if (!businessId) {
    throw new Error("SAGE_BUSINESS_ID is missing in .env");
  }

  const storedTokens = await readSageTokens();

  if (!storedTokens) {
    throw new Error(
      "Sage tokens not found. Please complete Sage login first."
    );
  }

  const expiresAt =
    new Date(storedTokens.saved_at).getTime() +
    storedTokens.expires_in * 1000;

  let tokens: SageTokenResponse = storedTokens;

  // Refresh the access token if it is close to expiry.
  if (Date.now() >= expiresAt - 30000) {
    tokens = await refreshSageToken(storedTokens.refresh_token);
    await saveSageTokens(tokens);
  }

  return new SageClient({
    accessToken: tokens.access_token,
    businessId,
  });
}

export const sageProvider: FinanceProvider = {
  source: "sage",

  async health() {
    try {
      const client = await getSageClient();
      await client.getAll<SageLedgerAccount>("ledger_accounts");

      return {
        ok: true,
        detail: "Sage API connection successful.",
      };
    } catch (error) {
      return {
        ok: false,
        detail:
          error instanceof Error
            ? error.message
            : "Unknown Sage connection error",
      };
    }
  },

  async accounts(): Promise<LedgerAccount[]> {
    const client = await getSageClient();

    const records =
      await client.getAll<SageLedgerAccount>("ledger_accounts");

    return normalizeLedgerAccounts(records);
  },

  async parties(): Promise<Party[]> {
    throw new Error("Sage contacts integration is not implemented yet.");
  },

  async invoices(): Promise<Invoice[]> {
    throw new Error("Sage invoices integration is not implemented yet.");
  },

  async bankTransactions(): Promise<BankTransaction[]> {
    throw new Error(
      "Sage bank transactions integration is not implemented yet."
    );
  },
};
