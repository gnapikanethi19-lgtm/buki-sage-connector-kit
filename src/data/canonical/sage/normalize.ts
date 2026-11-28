
import type {
  Party,
  LedgerAccount,
  Invoice,
  BankTransaction,
} from "../types";

import type {
  SageContact,
  SageLedgerAccount,
  SageInvoice,
  SageBankTransaction,
} from "./raw/types";

// Create a unique canonical ID
export const canonicalId = (sourceId: string) => `sage:${sourceId}`;

// Convert Sage account type into canonical account type
function accountTypeOf(
  raw?: string,
): LedgerAccount["type"] | undefined {
  if (!raw) return undefined;

  const value = raw.toLowerCase();

  if (value.includes("asset")) return "asset";
  if (value.includes("liabilit")) return "liability";
  if (value.includes("equity") || value.includes("capital")) return "equity";
  if (value.includes("income") || value.includes("revenue")) return "income";
  if (value.includes("expense") || value.includes("cost")) return "expense";

  return undefined;
}

// Normalize one ledger account
export function normalizeLedgerAccount(
  raw: SageLedgerAccount,
): LedgerAccount | null {
  const type = accountTypeOf(raw.ledger_account_type?.displayed_as);

  if (!type) return null;

  const account: LedgerAccount = {
    id: canonicalId(raw.id),
    source: "sage",
    sourceId: raw.id,
    name: raw.name,
    type,
  };

  if (raw.nominal_code !== undefined) {
    account.code = String(raw.nominal_code);
  }

  if (raw.updated_at) {
    account.sourceUpdatedAt = raw.updated_at;
  }

  return account;
}

// Normalize multiple ledger accounts
export function normalizeLedgerAccounts(
  records: SageLedgerAccount[],
): LedgerAccount[] {
  return records
    .map(normalizeLedgerAccount)
    .filter((account): account is LedgerAccount => account !== null);
}

// Normalize one Sage contact
export function normalizeSageContact(
  raw: SageContact,
): Party {
  const isSupplier = raw.contact_type_ids?.includes("SUPPLIER");

  const party: Party = {
    id: canonicalId(raw.id),
    source: "sage",
    sourceId: raw.id,
    name: raw.name ?? raw.displayed_as,
    kind: isSupplier ? "supplier" : "customer",
  };

  const email = raw.main_contact_person?.email ?? raw.email;

  if (email) {
    party.email = email;
  }

  if (raw.updated_at) {
    party.sourceUpdatedAt = raw.updated_at;
  }

  return party;
}

// Normalize multiple Sage contacts
export function normalizeSageContacts(
  records: SageContact[],
): Party[] {
  return records.map(normalizeSageContact);
}

// Convert Sage invoice status into canonical status
function normalizeInvoiceStatus(
  status?: string,
): Invoice["status"] {
  const value = status?.toLowerCase();

  if (value === "draft") return "draft";
  if (value === "paid") return "paid";
  if (value === "part_paid") return "part_paid";
  if (value === "void") return "void";

  return "unpaid";
}

// Normalize one Sage invoice
export function normalizeSageInvoice(
  raw: SageInvoice,
  kind: Invoice["kind"],
): Invoice | null {
  if (
    !raw.contact?.id ||
    !raw.currency?.displayed_as ||
    raw.total_amount === undefined ||
    raw.outstanding_amount === undefined
  ) {
    return null;
  }

  const lines = (raw.invoice_lines ?? [])
    .filter(
      (line) =>
        line.ledger_account?.id &&
        line.net_amount !== undefined,
    )
    .map((line) => ({
      description: line.description ?? "Invoice item",
      accountId: canonicalId(line.ledger_account!.id),
      net: line.net_amount!,
    }));

  if (lines.length === 0) return null;

  const invoice: Invoice = {
    id: canonicalId(raw.id),
    source: "sage",
    sourceId: raw.id,
    kind,
    partyId: canonicalId(raw.contact.id),
    date: raw.date,
    status: normalizeInvoiceStatus(raw.status),
    currency: raw.currency.displayed_as,
    total: raw.total_amount,
    outstanding: raw.outstanding_amount,
    lines,
  };

  if (raw.invoice_number) {
    invoice.number = raw.invoice_number;
  }

  if (raw.due_date) {
    invoice.dueDate = raw.due_date;
  }

  if (raw.updated_at) {
    invoice.sourceUpdatedAt = raw.updated_at;
  }

  return invoice;
}

// Normalize one Sage bank transaction
export function normalizeSageBankTransaction(
  raw: SageBankTransaction,
): BankTransaction | null {
  if (
    !raw.bank_account?.id ||
    !raw.currency?.displayed_as ||
    raw.amount === undefined
  ) {
    return null;
  }

  const transaction: BankTransaction = {
    id: canonicalId(raw.id),
    source: "sage",
    sourceId: raw.id,
    bankAccountId: canonicalId(raw.bank_account.id),
    date: raw.date,
    amount: raw.amount,
    currency: raw.currency.displayed_as,
    description:
      raw.description ?? raw.displayed_as ?? "Bank transaction",
  };

  if (raw.ledger_account?.id) {
    transaction.accountId = canonicalId(raw.ledger_account.id);
  }

  if (raw.contact?.id) {
    transaction.partyId = canonicalId(raw.contact.id);
  }

  if (raw.updated_at) {
    transaction.sourceUpdatedAt = raw.updated_at;
  }

  return transaction;
}

// Normalize multiple Sage bank transactions
export function normalizeSageBankTransactions(
  records: SageBankTransaction[],
): BankTransaction[] {
  return records
    .map(normalizeSageBankTransaction)
    .filter(
      (transaction): transaction is BankTransaction =>
        transaction !== null,
    );
}
