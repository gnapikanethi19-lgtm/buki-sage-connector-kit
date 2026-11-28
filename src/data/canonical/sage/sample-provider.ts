
import type { FinanceProvider } from "../providers/types";
import type {
  LedgerAccount,
  Party,
  Invoice,
  BankTransaction,
} from "../types";

import {
  sampleSageAccounts,
  sampleSageContacts,
  sampleSageInvoices,
  sampleSageBankTransactions,
} from "./sample-data";

import {
  normalizeLedgerAccounts,
  normalizeSageContacts,
  normalizeSageInvoice,
  normalizeSageBankTransactions,
} from "./normalize";

export const sageSampleProvider: FinanceProvider = {
  source: "sage",

  async health() {
    return {
      ok: true,
      detail: "Sage sample data provider is working.",
    };
  },

  async accounts(): Promise<LedgerAccount[]> {
    return normalizeLedgerAccounts(sampleSageAccounts);
  },

  async parties(): Promise<Party[]> {
    return normalizeSageContacts(sampleSageContacts);
  },

  async invoices(): Promise<Invoice[]> {
    const sales = normalizeSageInvoice(
      sampleSageInvoices[0]!,
      "sales",
    );

    const purchase = normalizeSageInvoice(
      sampleSageInvoices[1]!,
      "purchase",
    );

    return [sales, purchase].filter(
      (invoice): invoice is Invoice => invoice !== null,
    );
  },

  async bankTransactions(): Promise<BankTransaction[]> {
    return normalizeSageBankTransactions(
      sampleSageBankTransactions,
    );
  },
};
