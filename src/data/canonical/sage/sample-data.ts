
import type {
  SageLedgerAccount,
  SageContact,
  SageInvoice,
  SageBankTransaction,
} from "./raw/types";

// Sample Sage ledger accounts
export const sampleSageAccounts: SageLedgerAccount[] = [
  {
    id: "1001",
    displayed_as: "Cash Account",
    name: "Cash Account",
    nominal_code: 1001,
    ledger_account_type: {
      id: "asset",
      displayed_as: "Asset",
    },
  },
  {
    id: "2001",
    displayed_as: "Sales Revenue",
    name: "Sales Revenue",
    nominal_code: 2001,
    ledger_account_type: {
      id: "income",
      displayed_as: "Income",
    },
  },
  {
    id: "3001",
    displayed_as: "Office Expenses",
    name: "Office Expenses",
    nominal_code: 3001,
    ledger_account_type: {
      id: "expense",
      displayed_as: "Expense",
    },
  },
];

// Sample Sage contacts
export const sampleSageContacts: SageContact[] = [
  {
    id: "C001",
    displayed_as: "ABC Technologies",
    name: "ABC Technologies",
    contact_type_ids: ["CUSTOMER"],
    email: "abc@example.com",
  },
  {
    id: "S001",
    displayed_as: "XYZ Suppliers",
    name: "XYZ Suppliers",
    contact_type_ids: ["SUPPLIER"],
    email: "xyz@example.com",
  },
];

// Sample Sage invoices
export const sampleSageInvoices: SageInvoice[] = [
  {
    id: "INV001",
    displayed_as: "INV-001",
    invoice_number: "INV-001",
    date: "2026-11-20",
    due_date: "2026-12-20",
    status: "unpaid",
    currency: {
      id: "GBP",
      displayed_as: "GBP",
    },
    contact: {
      id: "C001",
      displayed_as: "ABC Technologies",
    },
    total_amount: 1500,
    outstanding_amount: 1500,
    invoice_lines: [
      {
        description: "Web development service",
        ledger_account: {
          id: "2001",
          displayed_as: "Sales Revenue",
        },
        net_amount: 1500,
      },
    ],
  },
  {
    id: "INV002",
    displayed_as: "PUR-001",
    invoice_number: "PUR-001",
    date: "2026-11-21",
    due_date: "2026-12-21",
    status: "paid",
    currency: {
      id: "GBP",
      displayed_as: "GBP",
    },
    contact: {
      id: "S001",
      displayed_as: "XYZ Suppliers",
    },
    total_amount: 500,
    outstanding_amount: 0,
    invoice_lines: [
      {
        description: "Office supplies",
        ledger_account: {
          id: "3001",
          displayed_as: "Office Expenses",
        },
        net_amount: 500,
      },
    ],
  },
];

// Sample Sage bank transactions
export const sampleSageBankTransactions: SageBankTransaction[] = [
  {
    id: "BT001",
    displayed_as: "Customer payment",
    date: "2026-11-22",
    amount: 1500,
    description: "Payment received from ABC Technologies",
    currency: {
      id: "GBP",
      displayed_as: "GBP",
    },
    bank_account: {
      id: "1001",
      displayed_as: "Cash Account",
    },
    ledger_account: {
      id: "2001",
      displayed_as: "Sales Revenue",
    },
    contact: {
      id: "C001",
      displayed_as: "ABC Technologies",
    },
  },
  {
    id: "BT002",
    displayed_as: "Office supplies payment",
    date: "2026-11-23",
    amount: -200,
    description: "Payment to XYZ Suppliers",
    currency: {
      id: "GBP",
      displayed_as: "GBP",
    },
    bank_account: {
      id: "1001",
      displayed_as: "Cash Account",
    },
    ledger_account: {
      id: "3001",
      displayed_as: "Office Expenses",
    },
    contact: {
      id: "S001",
      displayed_as: "XYZ Suppliers",
    },
  },
];
