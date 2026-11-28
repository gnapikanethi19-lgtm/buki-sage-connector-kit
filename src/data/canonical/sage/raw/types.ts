
/**
 * Sage API raw response types.
 * These describe the data received from Sage before normalization.
 */

export interface SageReference {
  id: string;
  displayed_as: string;
  $path?: string;
}

export interface SageLedgerAccount {
  id: string;
  displayed_as: string;
  $path?: string;
  created_at?: string;
  updated_at?: string;

  ledger_account_group?: SageReference;

  name: string;
  display_name?: string;
  visible_scopes?: string[];
  included_in_chart?: boolean;
  nominal_code?: number;

  ledger_account_type?: SageReference;
  ledger_account_classification?: SageReference;
  tax_rate?: SageReference;

  fixed_tax_rate?: boolean;
  visible_in_banking?: boolean;
  visible_in_expenses?: boolean;
  visible_in_journals?: boolean;
  visible_in_other_payments?: boolean;
  visible_in_other_receipts?: boolean;
  visible_in_reporting?: boolean;
  visible_in_sales?: boolean;

  balance_details?: {
    balance?: number;
    credit_or_debit?: string;
    credits?: number;
    debits?: number;
    from_date?: string;
    to_date?: string;
  };

  is_control_account?: boolean;
  control_name?: string;
  display_formatted?: string;
  tax_recoverable?: boolean;
  recoverable_percentage?: number;
  non_recoverable_ledger_account?: object;
  cis_materials?: boolean;
  tax_instalment?: boolean;
  cis_labour?: boolean;
  gifi_code?: number;
}

/** Sage collection response */
export interface SageListResponse<T> {
  $total?: number;
  $page?: number;
  $next?: string | null;
  $back?: string | null;
  $itemsPerPage?: number;
  $items?: T[];
}
export interface SageContact {
  id: string;
  displayed_as: string;
  name?: string;
  contact_type_ids?: string[];
  email?: string;
  main_contact_person?: {
    email?: string;
  };
  updated_at?: string;
}
export interface SageInvoiceLine {
  id?: string;
  description?: string;
  ledger_account?: SageReference;
  net_amount?: number;
}

export interface SageInvoice {
  id: string;
  displayed_as?: string;
  invoice_number?: string;
  date: string;
  due_date?: string;
  status?: string;
  currency?: SageReference;
  contact?: SageReference;
  total_amount?: number;
  outstanding_amount?: number;
  updated_at?: string;
  invoice_lines?: SageInvoiceLine[];
}
export interface SageInvoiceLine {
  id?: string;
  description?: string;
  ledger_account?: SageReference;
  net_amount?: number;
}

export interface SageInvoice {
  id: string;
  displayed_as?: string;
  invoice_number?: string;
  date: string;
  due_date?: string;
  status?: string;
  currency?: SageReference;
  contact?: SageReference;
  total_amount?: number;
  outstanding_amount?: number;
  updated_at?: string;
  invoice_lines?: SageInvoiceLine[];
}
export interface SageInvoiceLine {
  id?: string;
  description?: string;
  ledger_account?: SageReference;
  net_amount?: number;
}

export interface SageInvoice {
  id: string;
  displayed_as?: string;
  invoice_number?: string;
  date: string;
  due_date?: string;
  status?: string;
  currency?: SageReference;
  contact?: SageReference;
  total_amount?: number;
  outstanding_amount?: number;
  updated_at?: string;
  invoice_lines?: SageInvoiceLine[];
}
export interface SageBankTransaction {
  id: string;
  displayed_as?: string;
  date: string;
  amount: number;
  description?: string;
  currency?: SageReference;
  bank_account?: SageReference;
  ledger_account?: SageReference;
  contact?: SageReference;
  updated_at?: string;
}
