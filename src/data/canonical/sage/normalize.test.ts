
import { describe, it, expect } from "vitest";

import {
  normalizeLedgerAccounts,
  normalizeSageContacts,
  normalizeSageInvoice,
} from "./normalize";

import {
  sampleSageAccounts,
  sampleSageContacts,
  sampleSageInvoices,
} from "./sample-data";

describe("Sage normalization", () => {
  it("should convert Sage accounts into canonical accounts", () => {
    const result = normalizeLedgerAccounts(sampleSageAccounts);

    expect(result).toHaveLength(3);
    expect(result[0].id).toBe("sage:1001");
    expect(result[0].source).toBe("sage");
    expect(result[0].type).toBe("asset");
  });

  it("should convert Sage contacts into customers and suppliers", () => {
    const result = normalizeSageContacts(sampleSageContacts);

    expect(result).toHaveLength(2);

    expect(result[0].name).toBe("ABC Technologies");
    expect(result[0].kind).toBe("customer");

    expect(result[1].name).toBe("XYZ Suppliers");
    expect(result[1].kind).toBe("supplier");
  });

  it("should convert a Sage sales invoice", () => {
    const result = normalizeSageInvoice(
      sampleSageInvoices[0],
      "sales",
    );

    expect(result).not.toBeNull();
    expect(result!.id).toBe("sage:INV001");
    expect(result!.kind).toBe("sales");
    expect(result!.partyId).toBe("sage:C001");
    expect(result!.total).toBe(1500);
    expect(result!.outstanding).toBe(1500);
    expect(result!.status).toBe("unpaid");
    expect(result!.lines[0].accountId).toBe("sage:2001");
  });

  it("should convert a Sage purchase invoice", () => {
    const result = normalizeSageInvoice(
      sampleSageInvoices[1],
      "purchase",
    );

    expect(result).not.toBeNull();
    expect(result!.id).toBe("sage:INV002");
    expect(result!.kind).toBe("purchase");
    expect(result!.partyId).toBe("sage:S001");
    expect(result!.total).toBe(500);
    expect(result!.outstanding).toBe(0);
    expect(result!.status).toBe("paid");
    expect(result!.lines[0].accountId).toBe("sage:3001");
  });
});
